<?php
// Receives the contact form of the website and sends it by e-mail.
// Answers JSON: {"ok": true}, or {"ok": false, "errors": {field: reason}}.
declare(strict_types=1);

use Symfony\Component\Mailer\Mailer;
use Symfony\Component\Mailer\Transport\Smtp\EsmtpTransport;
use Symfony\Component\Mime\Address;
use Symfony\Component\Mime\Email;

const LANGUAGES = ['es', 'ca', 'en'];
const LIMITS = ['name' => 120, 'company' => 120, 'email' => 255, 'phone' => 40, 'message' => 4000];

function reply(int $status, array $body): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($body);
    exit;
}

function e(string $text): string
{
    return htmlspecialchars($text, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function render(string $template, array $vars): string
{
    extract($vars);
    ob_start();
    require __DIR__ . '/templates/' . $template . '.php';
    return ob_get_clean();
}

/** One line of text without control characters; `$lines` keeps line breaks. */
function clean(mixed $value, bool $lines = false): string
{
    $text = is_string($value) ? $value : '';
    $text = str_replace(["\r\n", "\r"], "\n", $text);
    $text = preg_replace($lines ? '/[^\P{C}\n\t]/u' : '/\p{C}+/u', $lines ? '' : ' ', $text) ?? '';
    return trim($text);
}

/** True while this address stays within the allowed number of requests. */
function allowed(string $address, array $limit): bool
{
    $max = (int) ($limit['max'] ?? 10);
    if ($max <= 0) {
        return true;
    }
    $folder = __DIR__ . '/var/rate';
    if (!is_dir($folder) && !@mkdir($folder, 0770, true) && !is_dir($folder)) {
        return true; // nowhere to count: do not lose requests because of it
    }
    $file = @fopen($folder . '/' . sha1($address) . '.json', 'c+');
    if (!$file) {
        return true;
    }
    flock($file, LOCK_EX);
    $since = time() - 60 * (int) ($limit['minutes'] ?? 60);
    $times = json_decode(stream_get_contents($file) ?: '[]', true) ?: [];
    $times = array_values(array_filter($times, fn ($time) => is_int($time) && $time > $since));
    $ok = count($times) < $max;
    if ($ok) {
        $times[] = time();
    }
    ftruncate($file, 0);
    rewind($file);
    fwrite($file, json_encode($times));
    flock($file, LOCK_UN);
    fclose($file);
    return $ok;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    reply(405, ['ok' => false]);
}

$configFile = __DIR__ . '/config.php';
if (!is_file($configFile) || !is_file(__DIR__ . '/vendor/autoload.php')) {
    error_log('gDesk contact form: server/config.php or server/vendor is missing');
    reply(500, ['ok' => false]);
}
require __DIR__ . '/vendor/autoload.php';
$config = require $configFile;

$origins = $config['allowed_origins'] ?? [];
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origins && $origin !== '' && !in_array($origin, $origins, true)) {
    reply(403, ['ok' => false]);
}

$raw = file_get_contents('php://input', false, null, 0, 32 * 1024 + 1);
if (strlen($raw) > 32 * 1024) {
    reply(413, ['ok' => false]);
}
$input = str_contains($_SERVER['CONTENT_TYPE'] ?? '', 'json') ? json_decode($raw, true) : $_POST;
if (!is_array($input)) {
    reply(400, ['ok' => false]);
}

// A field people never see. Programs that fill in everything are told all went well.
if (clean($input['web'] ?? '') !== '') {
    reply(200, ['ok' => true]);
}

$data = [
    'name' => clean($input['name'] ?? ''),
    'company' => clean($input['company'] ?? ''),
    'email' => clean($input['email'] ?? ''),
    'phone' => clean($input['phone'] ?? ''),
    'message' => clean($input['message'] ?? '', true),
];
$lang = in_array($input['lang'] ?? '', LANGUAGES, true) ? $input['lang'] : LANGUAGES[0];

$errors = [];
foreach (['name', 'email', 'message'] as $field) {
    if ($data[$field] === '') {
        $errors[$field] = 'required';
    }
}
foreach (LIMITS as $field => $limit) {
    if (mb_strlen($data[$field]) > $limit) {
        $errors[$field] = 'too_long';
    }
}
if (!isset($errors['email']) && !filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
    $errors['email'] = 'email';
}
if (empty($input['privacy'])) {
    $errors['privacy'] = 'privacy';
}
if ($errors) {
    reply(422, ['ok' => false, 'errors' => $errors]);
}

$address = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
if (!allowed($address, $config['rate_limit'] ?? [])) {
    reply(429, ['ok' => false]);
}

date_default_timezone_set($config['timezone'] ?? 'UTC');
$texts = require __DIR__ . '/texts.php';
$site = rtrim($config['site_url'] ?? '', '/');
$host = parse_url($site, PHP_URL_HOST) ?: $site;
$common = [
    'data' => $data,
    'theme' => $config['theme'] ?? [],
    'site' => $site,
    'host' => $host,
    'pageLanguage' => $lang,
    'when' => date('Y-m-d H:i'),
];

try {
    $smtp = $config['smtp'];
    $encryption = $smtp['encryption'] ?? 'starttls';
    $transport = new EsmtpTransport($smtp['host'], (int) $smtp['port'], $encryption === 'tls');
    if ($encryption === 'starttls') {
        $transport->setRequireTls(true);
    } elseif ($encryption === 'none') {
        $transport->setAutoTls(false);
    }
    if (($smtp['username'] ?? '') !== '') {
        $transport->setUsername($smtp['username']);
        $transport->setPassword($smtp['password'] ?? '');
    }
    $mailer = new Mailer($transport);
    $from = new Address($config['from']['address'], $config['from']['name'] ?? 'gDesk');
    $logo = __DIR__ . '/templates/logo.png';

    $t = $texts[$config['notify_language'] ?? 'es'] ?? $texts['es'];
    $vars = $common + ['t' => $t, 'lang' => $config['notify_language'] ?? 'es'];
    $who = $data['company'] !== '' ? $data['name'] . ' (' . $data['company'] . ')' : $data['name'];
    $message = (new Email())
        ->from($from)
        ->to(...$config['to'])
        ->replyTo(new Address($data['email'], $data['name']))
        ->subject(sprintf($t['notify_subject'], $who))
        ->text(render('request.txt', $vars))
        ->html(render('layout', $vars + ['title' => $t['notify_title'], 'body' => render('request', $vars)]))
        ->embedFromPath($logo, 'logo', 'image/png');
    $mailer->send($message);

    if (!empty($config['confirmation'])) {
        $t = $texts[$lang];
        $vars = $common + ['t' => $t, 'lang' => $lang];
        $copy = (new Email())
            ->from($from)
            ->to(new Address($data['email'], $data['name']))
            ->subject($t['confirm_subject'])
            ->text(render('confirmation.txt', $vars))
            ->html(render('layout', $vars + ['title' => $t['confirm_title'], 'body' => render('confirmation', $vars)]))
            ->embedFromPath($logo, 'logo', 'image/png');
        try {
            $mailer->send($copy);
        } catch (Throwable $problem) {
            // The request itself did arrive: the visitor is not told it failed.
            error_log('gDesk contact form: confirmation not sent: ' . $problem->getMessage());
        }
    }
} catch (Throwable $problem) {
    error_log('gDesk contact form: ' . $problem->getMessage());
    reply(500, ['ok' => false]);
}

reply(200, ['ok' => true]);

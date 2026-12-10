<?php
// Message for the people who answer the requests.
$c = $theme + ['brand' => '#1C64C8', 'text' => '#0F1A2B', 'muted' => '#586579', 'line' => '#E0E6EE', 'page' => '#EEF2F8'];
$rows = [
    $t['name'] => $data['name'],
    $t['company'] => $data['company'],
    $t['email'] => $data['email'],
    $t['phone'] => $data['phone'],
    $t['language'] => strtoupper($pageLanguage),
];
?>
      <p style="margin:0 0 24px;color:<?= e($c['muted']) ?>;"><?= e($t['notify_intro']) ?></p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid <?= e($c['line']) ?>;">
<?php foreach ($rows as $label => $value) { if ($value === '') { continue; } ?>
        <tr>
          <td width="170" style="padding:10px 12px 10px 0;border-bottom:1px solid <?= e($c['line']) ?>;font-size:13px;color:<?= e($c['muted']) ?>;vertical-align:top;"><?= e($label) ?></td>
          <td style="padding:10px 0;border-bottom:1px solid <?= e($c['line']) ?>;font-weight:600;vertical-align:top;"><?= e($value) ?></td>
        </tr>
<?php } ?>
      </table>
      <p style="margin:24px 0 8px;font-size:12px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;color:<?= e($c['brand']) ?>;"><?= e($t['message']) ?></p>
      <div style="padding:16px 18px;border-radius:12px;background:<?= e($c['page']) ?>;border-left:4px solid <?= e($c['brand']) ?>;"><?= nl2br(e($data['message'])) ?></div>
      <table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:28px;"><tr>
        <td style="border-radius:999px;background:<?= e($c['brand']) ?>;">
          <a href="mailto:<?= e(rawurlencode($data['email'])) ?>" style="display:inline-block;padding:12px 26px;font-size:15px;font-weight:600;color:#ffffff;text-decoration:none;"><?= e(sprintf($t['answer'], $data['name'])) ?></a>
        </td>
      </tr></table>
      <p style="margin:28px 0 0;font-size:12px;line-height:18px;color:<?= e($c['muted']) ?>;"><?= e(sprintf($t['notify_footer'], $host, $when)) ?></p>

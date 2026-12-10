<?php
// Frame shared by every message: header with the logo, a card and a footer.
// Tables and inline styles, because that is what mail programs understand.
$c = $theme + ['brand' => '#1C64C8', 'dark' => '#060D1A', 'accent' => '#7BE08F', 'page' => '#EEF2F8', 'text' => '#0F1A2B', 'muted' => '#586579', 'line' => '#E0E6EE'];
$font = "'Segoe UI', 'Helvetica Neue', Helvetica, Arial, sans-serif";
?>
<!doctype html>
<html lang="<?= e($lang) ?>">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title><?= e($title) ?></title>
</head>
<body style="margin:0;padding:0;background:<?= e($c['page']) ?>;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:<?= e($c['page']) ?>;">
<tr><td align="center" style="padding:32px 16px;">
  <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;">
    <tr><td style="background:<?= e($c['dark']) ?>;border-radius:18px 18px 0 0;padding:28px 36px;">
      <table role="presentation" cellpadding="0" cellspacing="0"><tr>
        <td style="vertical-align:middle;"><img src="cid:logo" width="40" height="40" alt="" style="display:block;border:0;border-radius:9px;"></td>
        <td style="vertical-align:middle;padding-left:12px;font-family:<?= $font ?>;">
          <div style="font-size:22px;line-height:24px;font-weight:700;color:#ffffff;">gDesk</div>
          <div style="font-size:12px;line-height:18px;color:#A3B1C6;"><?= e($t['tagline']) ?></div>
        </td>
      </tr></table>
    </td></tr>
    <tr><td style="height:4px;line-height:4px;font-size:0;background:<?= e($c['brand']) ?>;background-image:linear-gradient(90deg,<?= e($c['brand']) ?>,<?= e($c['accent']) ?>);">&nbsp;</td></tr>
    <tr><td style="background:#ffffff;padding:36px;font-family:<?= $font ?>;font-size:15px;line-height:24px;color:<?= e($c['text']) ?>;border-left:1px solid <?= e($c['line']) ?>;border-right:1px solid <?= e($c['line']) ?>;">
      <h1 style="margin:0 0 8px;font-size:24px;line-height:30px;font-weight:700;letter-spacing:-0.4px;color:<?= e($c['text']) ?>;"><?= e($title) ?></h1>
<?= $body ?>
    </td></tr>
    <tr><td style="background:#ffffff;border:1px solid <?= e($c['line']) ?>;border-top:1px solid <?= e($c['line']) ?>;border-radius:0 0 18px 18px;padding:20px 36px;font-family:<?= $font ?>;font-size:12px;line-height:18px;color:<?= e($c['muted']) ?>;">
      <?= $footer ?? '' ?>
      <a href="<?= e($site) ?>" style="color:<?= e($c['brand']) ?>;text-decoration:none;font-weight:600;"><?= e($host) ?></a>
    </td></tr>
  </table>
</td></tr>
</table>
</body>
</html>

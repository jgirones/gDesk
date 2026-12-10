<?php
// Copy sent to the visitor when `confirmation` is on.
$c = $theme + ['brand' => '#1C64C8', 'text' => '#0F1A2B', 'muted' => '#586579', 'line' => '#E0E6EE', 'page' => '#EEF2F8'];
?>
      <p style="margin:0 0 24px;color:<?= e($c['muted']) ?>;"><?= e(sprintf($t['confirm_intro'], $data['name'])) ?></p>
      <p style="margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;color:<?= e($c['brand']) ?>;"><?= e($t['confirm_copy']) ?></p>
      <div style="padding:16px 18px;border-radius:12px;background:<?= e($c['page']) ?>;border-left:4px solid <?= e($c['brand']) ?>;"><?= nl2br(e($data['message'])) ?></div>
      <table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:28px;"><tr>
        <td style="border-radius:999px;background:<?= e($c['brand']) ?>;">
          <a href="<?= e($site) ?>" style="display:inline-block;padding:12px 26px;font-size:15px;font-weight:600;color:#ffffff;text-decoration:none;"><?= e($t['visit']) ?></a>
        </td>
      </tr></table>
      <p style="margin:28px 0 0;font-size:12px;line-height:18px;color:<?= e($c['muted']) ?>;"><?= e(sprintf($t['confirm_footer'], $host)) ?></p>

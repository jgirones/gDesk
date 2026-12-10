<?= $t['notify_title'] ?>


<?= $t['name'] ?>: <?= $data['name'] ?>

<?php if ($data['company'] !== '') { ?><?= $t['company'] ?>: <?= $data['company'] ?>

<?php } ?>
<?= $t['email'] ?>: <?= $data['email'] ?>

<?php if ($data['phone'] !== '') { ?><?= $t['phone'] ?>: <?= $data['phone'] ?>

<?php } ?>
<?= $t['language'] ?>: <?= strtoupper($pageLanguage) ?>


<?= $t['message'] ?>:

<?= $data['message'] ?>


-- 
<?= sprintf($t['notify_footer'], $host, $when) ?>


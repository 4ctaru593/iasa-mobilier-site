<?php
// Version Hostinger (PHP mutualisé) de api/demande.js : même formulaire, même réponse.
// Réglages : définir DEST_EMAIL et FROM_EMAIL ci-dessous (FROM_EMAIL doit être une adresse du domaine, créée dans hPanel).
const DEST_EMAIL = 'contact@iasa.cm';           // validé le 08/12/2026
const FROM_EMAIL = 'site@iasamobilier.cm';      // A VALIDER : boîte créée sur Hostinger
const MAX = 8 * 1024 * 1024;

$json = strpos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false;
function reply($ok, $msg, $code = null) {
  global $json;
  if ($json) { http_response_code($code ?? ($ok ? 200 : 400)); header('Content-Type: application/json; charset=utf-8'); echo json_encode(['ok' => $ok, 'message' => $msg]); exit; }
  header('Location: ' . ($ok ? '/merci/' : '/demande/?erreur=1'), true, 303); exit;
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); exit('Méthode non autorisée'); }
if (!empty(trim($_POST['site_web'] ?? ''))) reply(true, 'ok');
$v = function ($k) { $x = $_POST[$k] ?? ''; if (is_array($x)) $x = implode(', ', $x); return mb_substr(trim(str_replace(["\r"], '', $x)), 0, 5000); };
if (!$v('organisation') || !$v('nom') || !$v('telephone') || !$v('accord')) reply(false, 'Champs obligatoires manquants.');
if (!preg_match('/^[+0-9 ().-]{8,20}$/', $v('telephone'))) reply(false, 'Téléphone invalide.');
$fields = ['organisation'=>'Organisation','secteur'=>'Secteur','ville'=>'Ville','type_projet'=>'Type de projet','service'=>'Service','espaces'=>'Espaces','effectif'=>'Effectif','surface'=>'Surface (m²)','echeance'=>'Échéance','budget'=>'Budget','message'=>'Message','selection'=>'Sélection','programme'=>'Programme (simulateur)','nom'=>'Nom','fonction'=>'Fonction','telephone'=>'Téléphone','email'=>'E-mail','canal'=>'Rappel préféré','accord'=>'Accord de recontact'];
$text = '';
foreach ($fields as $k => $l) { $val = $v($k); if ($val !== '') $text .= "$l : $val\n"; }
$subject = '=?UTF-8?B?' . base64_encode("Demande d'étude · " . $v('organisation') . ' · ' . $v('secteur')) . '?=';
$b = 'iasa' . bin2hex(random_bytes(8));
$headers = "From: Site IASA <" . FROM_EMAIL . ">\r\nMIME-Version: 1.0\r\nContent-Type: multipart/mixed; boundary=\"$b\"\r\n";
$mail = filter_var($v('email'), FILTER_VALIDATE_EMAIL); if ($mail) $headers .= "Reply-To: $mail\r\n";
$body = "--$b\r\nContent-Type: text/plain; charset=utf-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($text)) . "\r\n";
if (!empty($_FILES['piece_jointe']['tmp_name']) && is_uploaded_file($_FILES['piece_jointe']['tmp_name'])) {
  if ($_FILES['piece_jointe']['size'] > MAX) reply(false, 'Pièce jointe trop lourde (8 Mo max).');
  $name = preg_replace('/[^\w.\- ]/', '_', $_FILES['piece_jointe']['name']);
  $body .= "--$b\r\nContent-Type: application/octet-stream; name=\"$name\"\r\nContent-Disposition: attachment; filename=\"$name\"\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode(file_get_contents($_FILES['piece_jointe']['tmp_name']))) . "\r\n";
}
$body .= "--$b--";
if (!mail(DEST_EMAIL, $subject, $body, $headers, '-f' . FROM_EMAIL)) reply(false, "Échec de l'envoi.", 502);
reply(true, 'Demande envoyée.');

<?php
include "config.php";

$nom = $_POST['nom'];
$email = $_POST['email'];

$sql = "INSERT INTO visiteurs (nom, email) VALUES ('$nom', '$email')";

if ($conn->query($sql) === TRUE) {
    echo "Inscription réussie 🔥 <br>";
    echo "<a href='index.html'>Retour</a>";
} else {
    echo "Erreur : " . $conn->error;
}
?>
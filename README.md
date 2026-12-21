[README.md](https://github.com/user-attachments/files/36663523/README.md)
# 🌿 Ma météo — Compagnon de climat intérieur

**Ma météo** est une application web progressive (PWA) gratuite, open source et 100 % hors-ligne dédiée au suivi du bien-être mental, à l'auto-observation émotionnelle et à l'apaisement.

Conçue sans compte, sans abonnement et sans aucun traqueur publicitaire, elle offre un espace refuge pour prendre 1 minute pour soi chaque jour.

---

## ✨ Fonctionnalités principales

* **🌤️ Suivi quotidien sans friction** : Choix de sa météo intérieure, nuances d'émotions cumulables, curseurs d'énergie et de charge mentale, petits appuis et notes libres.
* **☀️ Capsule des jours de soleil** : Écris un mot bienveillant les jours où tout va bien ; l'application le fait réapparaître automatiquement pour te réconforter les jours plus gris.
* **🫁 Espace Calme** :
  * **Cohérence cardiaque** guidée (5 min) avec **ambiance sonore de forêt** (pluie douce ou vent dans les arbres générés nativement en Web Audio, sans fichier audio lourd).
  * **Rituel de délestage** : zone d'écriture éphémère qui s'envole dans les nuages sans jamais être enregistrée.
  * **Boîte à douceur** personnalisable et **ancrage sensoriel** (méthode 5-4-3-2-1).
* **😴 Suivi du sommeil & 📊 Historique** : Moyennes sur 7 et 30 jours, repérage des meilleurs appuis, graphique Énergie/Stress et **Bocal à bons moments** pour piocher un ancien souvenir positif.
* **🎨 Personnalisation & Accessibilité** : 10 thèmes pastel, fond forêt avec filtre adaptatif, mode sombre, mode *Lisibilité +* (contraste élevé), synthèse vocale et verrouillage optionnel par code PIN.

---

## 🔒 Éthique, Confidentialité & Sobriété numérique

* **100 % Local** : Toutes tes données restent stockées exclusivement dans la mémoire de ton appareil (`localStorage`). Aucune donnée n'est envoyée sur un serveur.
* **Zéro notification intrusive** : L'application respecte ton calme et propose uniquement un générateur optionnel de rappel doux (`.ics`) pour ton agenda personnel.
* **Sobriété numérique** : Sans serveur ni transfert permanent de données, l'application limite son empreinte carbone et fonctionne intégralement en mode avion.
* **Sauvegarde libre** : Export et restauration complète en un clic au format `.json` ou tableau `.csv`.

---

## 📱 Installer l'application sur téléphone

1. Ouvre l'application depuis ton navigateur mobile : `https://Klr-CGU.github.io/Ma-Meteo`
2. **Sur Android (Chrome)** : Appuie sur le menu `⋮` puis **« Ajouter à l'écran d'accueil »** (ou *Installer l'application*).
3. **Sur iPhone (Safari)** : Appuie sur le bouton **Partager** puis **« Sur l'écran d'accueil »**.

---

## 🛠️ Stack technique

* **HTML5 / CSS3 / JavaScript Vanilla** (zéro dépendance externe, poids ultra-léger).
* **PWA (Service Worker + Manifest)** pour le fonctionnement hors-ligne et l'installation native.
* **Web Audio API** pour la synthèse sonore procédurale (pluie et vent).

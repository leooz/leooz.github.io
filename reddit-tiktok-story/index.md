---
title: "Reddit TikTok Story"
description: "Des scripts qui transforment un post Reddit en vidéo TikTok"
date: 2023-07-01
registre: tech
tags: [javascript, ffmpeg, automatisation]
aside: false
---

# Reddit TikTok Story

Tu vois les vidéos TikTok où une voix raconte une histoire Reddit sur une vidéo de fond ? J'ai fait des scripts pour les fabriquer. C'était entre mai et juillet 2023.

## Comment ça marche

C'est une suite de petits scripts en Node, chacun fait une étape :

1. récupérer les meilleurs posts d'un subreddit ;
2. les traduire en français avec Google ;
3. les faire lire par une voix Microsoft ;
4. repasser l'audio dans AssemblyAI pour avoir les sous-titres ;
5. coller le tout sur une vidéo de fond avec ffmpeg.

![Le schéma des scripts, de Reddit jusqu'à TikTok](/logo/bon.png)

Donc une machine lit le texte, et une autre réécoute pour savoir ce qui a été dit et à quel moment. Ça donne des sous-titres calés sur la voix, ça fait le taf.

## Où ça en est

Il y a neuf vidéos dans mon dossier « final ». La dernière étape, l'envoi automatique sur TikTok, est restée à l'état de brouillon.

---
title: "Vinted Discord Bot"
description: "Un bot Discord qui prévient quand un article sort sur Vinted"
date: 2023-01-24
registre: tech
tags: [javascript, discord, bot]
aside: false
---

# Vinted Discord Bot

Un bot Discord qui surveille Vinted à ta place. Tu lui donnes une recherche, et quand un nouvel article sort, il le poste dans ton salon.

J'ai commencé en avril 2021 et je l'ai repris en janvier 2023.

## Comment ça marche

C'est du Node avec discord.js. Pour chaque recherche, le bot demande régulièrement à Vinted le dernier article en ligne. S'il ne l'a pas déjà vu, il l'envoie. C'est tout.

Chaque personne a ses salons privés sur le serveur, un par recherche. Ça se gère avec trois commandes : `-addC` pour en créer, `-modC` pour changer une recherche et `-delC` pour tout supprimer.

## Où ça en est

En janvier 2023, j'ai commencé à le réécrire avec les nouvelles commandes de Discord et une base Firebase, à la place du fichier JSON où je notais tout le monde. Cette version-là est restée en chantier.

Dans ma liste de trucs à faire, il y avait aussi une version payante en crypto, avec juste à côté : « jsp trop comment intégrer ça ».

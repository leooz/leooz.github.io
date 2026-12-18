---
title: "IoT Games"
description: "Un jeu de tir à l'arc avec une vraie manette"
date: 2023-11-07
registre: tech
tags: [python, iot, jeu]
aside: false
---

# IoT Games

Un petit jeu de tir à l'arc avec une manette faite maison. C'était un projet d'école, fait à quatre. Le jeu a été codé en quelques jours, du 2 au 7 novembre 2023.

## Comment ça marche

Le jeu est en Python, avec la librairie Arcade. Tu rentres ton nom, tu tires sur les cibles avant la fin du chrono, et ton score est enregistré.

L'idée, c'est que la manette envoie ses infos au jeu en MQTT : tu tournes l'arc avec un potentiomètre et tu tires avec un bouton. Sans la manette, ça marche aussi au clavier, avec les flèches et la barre espace.

Moi je me suis surtout occupé de la logique du jeu : l'angle de l'arc, la position des flèches et le chrono.

Le code est [sur GitHub](https://github.com/Benjamin-htr/bow_iot).

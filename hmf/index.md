---
title: "HMF"
description: "La scène et les lumières d'un festival techno"
date: 2026-10-31
registre: atelier
tags: [festival, lumiere, scenographie]
aside: false
---

<script setup>
import Galerie from '../.vitepress/components/Galerie.vue'
const pieces = ['tube-souple', 'tube-triangle', 'colonnes', 'table-dj', 'lettres'].map((n) => ({ src: `/hmf/${n}.mp4`, video: true }))
</script>

# HMF

HMF, c'est le Halloween Music Festival, un festival techno à Lille, les 30 et 31 octobre 2026. On a fabriqué les lumières et tout le système qui va avec. Moi j'ai géré la scénographie.

<video src="/hmf/scene.mp4" aria-label="La scène du HMF allumée pendant le festival" controls autoplay muted loop playsinline style="width: 100%; border-radius: 12px; margin-top: 24px"></video>

## Ce qu'on a fabriqué

- quatre gros tubes souples de 7,50 m, qui pendent autour de la scène ;
- dix tubes triangle d'un mètre ;
- des colonnes, en sections de 50 cm qu'on empile ;
- la table DJ ;
- et les lettres H, M et F, avec 150 pixels.

<Galerie :medias="pieces" alt="Pièce de la scène du HMF" />

Pendant la soirée, tout se pilote en direct, en fonction de la musique.

C'est de là qu'est né [Atelier Blue Data](/atelier-blue-data/).

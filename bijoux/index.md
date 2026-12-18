---
title: "Bijoux"
description: "Les bagues que je fais de temps en temps"
date: 2026-12-18
registre: atelier
tags: [bijoux, bagues]
aside: false
---

<script setup>
import Galerie from '../.vitepress/components/Galerie.vue'
import { data as bagues } from './medias.data.mts'
</script>

# Bijoux

De temps en temps, je fais des bagues.

## La bague cœur

<Galerie :medias="bagues.coeur" alt="Bague argentée avec une pierre violette en forme de cœur" />

## La bague striée

Portée, et avant ça en cire.

<Galerie :medias="bagues.striee" alt="Bague striée" />

## La bague avec une pierre

<Galerie :medias="bagues.pierre" alt="Bague avec une pierre sombre" />

## En cire

<Galerie :medias="[...bagues.fleur, ...bagues.cire, ...bagues.cires]" alt="Modèle de bague en cire bleue" />

## L'atelier

<Galerie :medias="bagues.atelier" alt="Mon atelier" />

---
title: "Diacter"
description: "Des dictées générées par IA pour bosser son français"
date: 2023-08-22
registre: tech
tags: [web, nextjs, ia]
aside: false
---

# Diacter

Diacter, c'est un site pour bosser son français, un peu dans l'idée du Projet Voltaire. Sauf que là, c'est une IA qui écrit les exercices.

J'ai codé presque tout pendant l'été 2023, en gros de fin juin à fin août.

## Comment ça marche

Il y a deux parties : les dictées et les exercices.

Pour une dictée, tu choisis ton niveau. GPT écrit un texte, Azure le lit à voix haute, et toi tu tapes ce que tu entends. Le site compare avec l'original et te donne un score. À partir de 70 % de mots justes, c'est bon.

Pour les exercices, GPT génère des questions et leur correction.

Chaque génération coûte des crédits, qui s'achètent avec Stripe. Le site est en Next.js 13, avec Prisma derrière. Je suis parti du code de Breadit, un tuto, et j'ai viré ce qui ne servait pas.

## Ce qui a coincé

Générer le texte puis l'audio, ça passait mal avec les edge functions. Du coup j'ai mis une file d'attente avec Redis : le site lance la dictée, puis demande régulièrement si elle est prête.

L'autre galère, c'était de récupérer une réponse propre de GPT pour les exercices. Au début je découpais son texte, et c'était pas fiable. J'ai fini par lui demander du JSON.

Et il a fallu que la voix dise la ponctuation, sinon pour une dictée c'est pas terrible.

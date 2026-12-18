---
title: "PartiPark"
description: "Louer sa place de parking entre particuliers"
date: 2024-12-04
registre: tech
tags: [web, nestjs, nextjs]
aside: false
---

# PartiPark

PartiPark, c'est une appli pour louer sa place de parking entre particuliers. Tu as une place qui ne sert pas, tu mets une annonce, quelqu'un la réserve.

On l'a faite à plusieurs, entre septembre 2023 et décembre 2024. Moi j'étais surtout sur le back.

## Comment ça marche

Le back est en NestJS, avec Prisma pour la base de données. Il gère les comptes, les annonces, la recherche d'adresse, les réservations, les avis et un portefeuille par utilisateur. Les photos des annonces partent sur S3.

Le front est en Next.js, et c'est surtout les autres qui l'ont fait. Il y a aussi une petite landing page à part, que j'ai faite en juin 2024.

Pour la mise en ligne, c'est du Docker Compose et des GitHub Actions.

## Ce qui a pris du temps

Les mails, déjà : il y a plusieurs commits « mailing try fix » avant d'arriver à « mailing without error ».

Et le paiement. J'ai commencé à le préparer en septembre 2024, et le commit « stripe ok » date du 4 décembre. C'est aussi le dernier du back.

---
title: "Behind minikube's Emojis 🚜 🐳 🚀"
description: "A Thanksgiving reflection on minikube's memorable emojis, the 950+ contributors behind the project, and the community that made it what it is."
pubDate: 2026-11-26
image: "/videos/minikube-all-emojis.png"
imageAlt: "A slide showing all of minikube's emojis"
draft: false
---

# Behind minikube’s Emojis 🚜 🐳 🚀 & the Lower Case "m"
I've spoken at dozens of conferences and never teared up, but after seven years leading and maintaining [minikube](https://minikube.sigs.k8s.io/) and helping ship more than 135 releases, I nearly teared up while putting together a slide for KubeCon North America 2026.

It wasn't a slide about features or technical details. It was about the people who made all of this possible through all of these years.

This Thanksgiving, I've been thinking about those people—and about the unlikely little detail that so many users remember first: the emojis.

Watch the clip below for a story I share about Jose Donizetti Brito Junior, one of minikube's passionate contributors. It's just one of many stories that make this community special.

<figure>
  <video controls playsinline preload="none" width="1920" height="1080" poster="../../videos/minikube-all-emojis-small.webp" aria-label="KubeCon NA 2026: the people behind minikube’s emojis" aria-describedby="minikube-video-caption">
    <source src="../../videos/kubecon26_thanksgiving_all_of_minikube_emojis.mp4" type="video/mp4">
    Your browser does not support embedded video. <a href="../../videos/kubecon26_thanksgiving_all_of_minikube_emojis.mp4">Watch or download the KubeCon clip</a>.
  </video>
  <figcaption id="minikube-video-caption">A personal story about minikube contributor Jose Donizetti Brito Junior, from KubeCon North America 2026. <a href="../../videos/kubecon26_thanksgiving_all_of_minikube_emojis.mp4">Open the video directly</a>.</figcaption>
</figure>

You can also [watch the full talk, “10 Years of minikube and the Future of Millions of Users,” on YouTube](https://www.youtube.com/watch?v=GJZ-__Lti48).

## “The tool with the emojis!”

At KubeCons, I'd often meet users who recognized minikube. Sometimes, before we talked about actual Kubernetes, they'd remember it as **“the tool with the emojis!”**

That always made me smile. A small design choice had become something people associated with the whole project.

minikube was using emojis in its terminal output as early as 2016, when that was still unusual for a command-line tool. They became one of the project's signatures—and something users remembered years later.

The thinking behind the design is captured in a tongue-in-cheek Google design doc titled **“minikube for millennials”** by Thomas Strömberg. The emojis evolved over time, but the idea stayed the same: make minikube's output easier to follow, a little less intimidating, and a little more human.

A command-line tool can be useful without being joyless. If a few colorful symbols help someone feel more comfortable starting their first Kubernetes cluster, I think that's worth something.

Rubén Baez added spinning emojis for "tasks that took a while" such as "Preparing Kubernetes ...", and they made so many users happy. I'll never forget Peter's reaction—how happy he was to see those emojis spinning!

Not everyone was convinced about the icons. Anders F Björklund, for instance, voted for monochrome icons at the time and pointed out that a tractor "🚜" wasn't necessarily an obvious symbol for “pulling images” in every language. 

But looking back, Anders said, “in hindsight I actually like all the colors (especially with every company logo going boring…).”

That little exchange captures something I love about open source: we can disagree about a tractor, learn from each other's perspectives, and still build something together that people remember years later.



## The lowercase m

For years, we insisted on writing **minikube** with a lowercase “m.” Partly because it's *mini*: we wanted it to feel approachable, not intimidating. But it was also a little reminder for ourselves to stay humble, no matter how big the project became. So minikube is not just stylish but also humble!

## Behind every emoji, there are people

The story behind those emojis is really a story about people: **more than 950 open-source contributors** I've had the privilege to lead, collaborate with, and learn from, people who chose to dedicate time from their personal lives to this open-source project.

When I think about minikube, I think about people like Jose Donizetti Brito Junior, Predrag Rogic, Jiaming Tang, Anders F Björklund, Sharif Elgamal, Thomas Strömberg, Yanshu Zhao, Tara Hernandez, Dan Lorenc, Sylvester Carolan, Nir Soffer, Bob Sira Sira, Rubén Baez, Divy Singhvi, Akihiro Suda, Aaron Prindle, and hundreds more who made minikube what it is today.

No list in a blog post or on a conference slide could do justice to everyone. If your name isn't here, please know that this thank-you is for you, too.

## A Thanksgiving thank-you

Seven years and 135+ releases give me plenty to look back on. But what made that KubeCon slide emotional wasn't the release count. It was remembering the people behind it.

I'm endlessly grateful to every contributor who has given their time, care, and creativity to minikube. And I'm grateful to the millions of users who have made it part of their work and learning, helping the project reach **more than 18 million downloads**.

The emojis might be what people recognize first. The people behind them are what I'm most thankful for.

Happy Thanksgiving. 🦃🙏

Medya.

P.S. If you're curious about the actual Go code behind the emojis, check out minikube's [style package](https://github.com/kubernetes/minikube/blob/master/pkg/minikube/style/style.go).
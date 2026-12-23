---
# Copy this file to _posts/YYYY-MM-DD-name.md; the post then appears at /blog/YYYY/name/.
# Files in _drafts/ are never published (preview them locally with `jekyll serve --drafts`).
layout: post
title: "Post title"
date: 2026-01-01 10:00:00
description: One sentence shown under the title in the blog list.
tags: llm efficiency # separated by spaces, each one gets a page at /blog/tag/<tag>/
selected: false # true: also show the post on the homepage
# listed: false # keep the post online but leave it out of /blog/
# thumbnail: /assets/img/blog/cover.png # small image in the blog list
# redirect: https://example.com/post # link to a post hosted elsewhere (Zhihu, WeChat, ...) instead of this page
related_posts: false
toc:
  beginning: true # table of contents at the top; remove for short posts
---

## Section

Text with a [link](https://fscdc.github.io/), inline math $$ p(x_t \mid x_{<t}) $$, and `code`.

```python
print("hello")
```

{% include figure.liquid path="assets/img/publication_preview/mmflash.png" class="img-fluid rounded z-depth-1" zoomable=true caption="Click to zoom." %}

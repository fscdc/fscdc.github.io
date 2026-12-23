---
layout: page
permalink: /blog/
title: blog
description: notes on research, engineering, and everything in between.
nav: true
nav_order: 4
---

<!-- new post: copy _drafts/post-template.md to _posts/YYYY-MM-DD-name.md -->

{% assign listed_posts = site.posts | where_exp: "post", "post.listed != false" %}

{% if listed_posts.size > 0 %}
{% include blog_list.liquid posts=listed_posts group_by_year=true %}
{% else %}
No posts yet.
{% endif %}

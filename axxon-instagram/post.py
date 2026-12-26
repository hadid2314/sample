#!/usr/bin/env python3
"""Publish one AXXON post to Instagram.

Usage: python3 post.py <post number 1-100>
       python3 post.py next     (the post after the last one logged in posted.log)

The Instagram access token is added to requests by the session's network
proxy, so the Authorization header below only carries a placeholder.
"""
import json, os, sys, time, urllib.parse, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
BASE = "https://raw.githubusercontent.com/hadid2314/sample/claude/nifty-johnson-8y3zi2/axxon-instagram/"
API = "https://graph.instagram.com/v23.0"
LOG = os.path.join(HERE, "posted.log")


def call(path, params=None, method="GET"):
    data = urllib.parse.urlencode(params).encode() if params and method == "POST" else None
    url = API + path + ("?" + urllib.parse.urlencode(params) if params and method == "GET" else "")
    req = urllib.request.Request(url, data=data, method=method, headers={"Authorization": "Bearer placeholder"})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        sys.exit(f"Instagram refused the request ({e.code}): {e.read().decode()[:500]}")


def main():
    posts = json.load(open(os.path.join(HERE, "manifest.json")))
    arg = sys.argv[1] if len(sys.argv) > 1 else "next"
    if arg == "next":
        done = [int(l.split()[0]) for l in open(LOG)] if os.path.exists(LOG) else []
        n = (max(done) if done else 0) + 1
    else:
        n = int(arg)
    if not 1 <= n <= len(posts):
        sys.exit(f"No post number {n}: the set has {len(posts)} posts.")
    p = posts[n - 1]
    made = call("/me/media", {"image_url": BASE + p["file"], "caption": p["caption"]}, "POST")
    for _ in range(20):
        st = call("/" + made["id"], {"fields": "status_code"}).get("status_code")
        if st == "FINISHED":
            break
        if st == "ERROR":
            sys.exit(f"Instagram could not process image {n}.")
        time.sleep(3)
    out = call("/me/media_publish", {"creation_id": made["id"]}, "POST")
    with open(LOG, "a") as f:
        f.write(f"{n} {out['id']} {time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime())}\n")
    print(f"Published post {n}: media id {out['id']}")


if __name__ == "__main__":
    main()

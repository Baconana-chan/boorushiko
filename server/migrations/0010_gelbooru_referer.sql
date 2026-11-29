-- Gelbooru's image CDN redirects requests without a Referer to /hotlink.php, so
-- `/t/:id` never got a preview and the origin could be flagged dead. The page
-- origin is enough for the CDN, so existing rows get it too, not just new imports.

UPDATE post_origins
   SET referer_policy = 'origin'
 WHERE provider = 'gelbooru'
   AND (referer_policy IS NULL OR referer_policy = 'none');

UPDATE post_origins
   SET status = 'ok'
 WHERE provider = 'gelbooru'
   AND status = 'source_dead';

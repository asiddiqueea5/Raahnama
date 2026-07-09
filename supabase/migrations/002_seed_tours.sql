-- Seed tours from static content into Supabase
-- Run after 001_initial_schema.sql

INSERT INTO tours (slug, name, location, duration, difficulty, price_from, image_url, highlights, active, featured) VALUES
  ('triund', 'McLeodganj & Triund', 'Dharamshala, Himachal Pradesh', '2 days / 1 night', 'Moderate', 3499, '/photos/post-DZm-RUZmeBL-0.webp', '["Sunrise at Triund", "Camp under stars", "McLeodganj cafes"]', true, true),
  ('kareri', 'Kareri Lake Trek', 'Near Dharamshala, Himachal Pradesh', '2 to 3 days', 'Moderate', 4499, '/photos/thumb-DWbp31kCRVJ.jpg', '["Alpine lake views", "Forest trails", "Expert local guides"]', true, false),
  ('chopta', 'Chopta & Tungnath', 'Uttarakhand', '3 days / 2 nights', 'Moderate', 4999, '/photos/post-DWzffobE_fB-0.webp', '["Highest Shiva temple", "Chandrashila summit", "Rhododendron forests"]', true, true),
  ('kedarkantha', 'Kedarkantha Trek', 'Uttarakhand', '4 days / 3 nights', 'Moderate', 5999, '/photos/post-DXYnjC-jgNz-1.webp', '["Snow summit views", "Pine forests", "Winter favourite"]', true, false),
  ('manali-kasol', 'Manali & Kasol', 'Himachal Pradesh', '4 to 5 days', 'Easy', 6499, '/photos/post-DZu4qyYj3Av-0.jpg', '["River rafting", "Parvati Valley", "Mountain cafes"]', true, false),
  ('kuari', 'Kuari Pass', 'Uttarakhand', '5 days / 4 nights', 'Challenging', 7999, '/photos/post-DXYnjC-jgNz-0.webp', '["Nanda Devi views", "High altitude meadows", "Classic Himalayan route"]', true, false),
  ('tirthan-jibhi', 'Tirthan & Jibhi', 'Himachal Pradesh', '3 days / 2 nights', 'Easy', 4499, '/photos/post-DZm-RUZmeBL-1.webp', '["Riverside stays", "Hidden villages", "Trout fishing trails"]', true, false),
  ('auli', 'Auli Ski & Views', 'Uttarakhand', '3 days / 2 nights', 'Easy', 5499, '/photos/post-DZm-RUZmeBL-2.webp', '["Cable car ride", "Himalayan panoramas", "Winter snow trips"]', true, false)
ON CONFLICT (slug) DO NOTHING;

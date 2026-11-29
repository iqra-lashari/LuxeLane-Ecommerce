--
-- PostgreSQL database dump
--

\restrict 2XO88MJ0JihSmSeWtoFhVrhc6BdFLcHyHiSMz5d1BheFdfeDm3EdCwt6DiM0KKN

-- Dumped from database version 18.7
-- Dumped by pg_dump version 18.7

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Data for Name: products; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (4, 'Black Maxi Dress', NULL, 64.99, 'Dresses', 'product-04.jpg', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (5, 'Classic Beige Outfit', NULL, 74.99, 'Women', 'product-05.jpg', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (6, 'Premium Casual Look', NULL, 49.99, 'Women', 'product-06.jpg', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (7, 'Modern Office Blazer', NULL, 79.99, 'Jackets', 'product-07.jpg', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (8, 'Elegant Everyday Wear', NULL, 44.99, 'Women', 'product-08.jpg', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (10, 'Chic Fashion Dress', NULL, 59.99, 'Dresses', 'product-10.jpg', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (11, 'Minimal Beige Style', NULL, 54.99, 'Women', 'product-11.jpg', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (12, 'Premium Women''s Wear', NULL, 84.99, 'Women', 'product-12.jpg', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (13, 'Sophisticated Blouse', NULL, 34.99, 'Tops', 'product-13.jpg', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (14, 'Luxury Black Collection', NULL, 74.99, 'Women', 'product-14.jpg', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (15, 'Tailored Wide Leg Pants', NULL, 49.99, 'Pants', 'pants-01.png', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (16, 'Classic Straight Pants', NULL, 44.99, 'Pants', 'pants-02.png', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (17, 'Relaxed Beige Trousers', NULL, 52.99, 'Pants', 'pants-03.png', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (18, 'High Waist Casual Pants', NULL, 46.99, 'Pants', 'pants-04.png', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (19, 'Smart Everyday Pants', NULL, 48.99, 'Pants', 'pants-05.png', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (20, 'Minimal White Sneakers', NULL, 59.99, 'Shoes', 'shoes-01.png', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (21, 'Classic Elegant Heels', NULL, 69.99, 'Shoes', 'shoes-02.png', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (22, 'Everyday Flats', NULL, 44.99, 'Shoes', 'shoes-03.png', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (23, 'Casual Sneakers', NULL, 64.99, 'Shoes', 'shoes-04.png', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (24, 'Chic Loafers', NULL, 58.99, 'Shoes', 'shoes-05.png', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (25, 'Blush Shoulder Bag', NULL, 69.99, 'Bags', 'bags-01.png', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (26, 'Classic Tote Bag', NULL, 74.99, 'Bags', 'bags-02.png', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (27, 'Mini Crossbody Bag', NULL, 54.99, 'Bags', 'bags-03.png', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (28, 'Quilted Evening Bag', NULL, 79.99, 'Bags', 'bags-04.png', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (29, 'Everyday Shopper Bag', NULL, 64.99, 'Bags', 'bags-05.png', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (30, 'Floral Pink Dress', NULL, 34.99, 'Kids', 'kids-01.png', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (31, 'Boys Navy Casual Outfit', NULL, 39.99, 'Kids', 'kids-02.png', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (32, 'Heart Sweatshirt Set', NULL, 32.99, 'Kids', 'kids-03.png', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (33, 'Kids Casual Outfit', NULL, 36.99, 'Kids', 'kids-04.png', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (34, 'Pastel Party Dress', NULL, 38.99, 'Kids', 'kids-05.png', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (35, 'Smart Casual Boys Set', NULL, 42.99, 'Kids', 'kids-06.png', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (36, 'Cozy Pink Tracksuit', NULL, 29.99, 'Kids', 'kids-07.png', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (37, 'Classic Navy Shirt', NULL, 49.99, 'Men', 'men-01.png', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (38, 'Beige Casual Outfit', NULL, 69.99, 'Men', 'men-02.png', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (39, 'Smart Casual Blazer', NULL, 89.99, 'Men', 'men-03.png', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (40, 'Everyday Basic Tee', NULL, 24.99, 'Men', 'men-04.png', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (41, 'Modern Polo Shirt', NULL, 34.99, 'Men', 'men-05.png', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (42, 'Classic Men''s Outfit', NULL, 54.99, 'Men', 'men-06.png', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (43, 'Minimal Gold Necklace', NULL, 24.99, 'Accessories', 'accessories-01.png', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (44, 'Classic Sunglasses', NULL, 29.99, 'Accessories', 'accessories-02.png', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (45, 'Blush Hair Accessory', NULL, 14.99, 'Accessories', 'accessories-03.png', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (46, 'Elegant Wrist Watch', NULL, 59.99, 'Accessories', 'accessories-04.png', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (47, 'Printed Silk Scarf', NULL, 19.99, 'Accessories', 'accessories-05.png', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (48, 'Classic Fashion Belt', NULL, 22.99, 'Accessories', 'accessories-06.png', 20, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (2, 'Elegant Blazer Set', NULL, 89.99, 'Jackets', 'product-02.jpg', 19, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (3, 'Sage Satin Blouse', NULL, 39.99, 'Tops', 'product-03.jpg', 19, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (9, 'Luxury Satin Outfit', NULL, 69.99, 'Women', 'product-09.jpg', 19, '2026-11-26 02:10:09.107548+05');
INSERT INTO public.products (id, name, description, price, category, image, stock, created_at) VALUES (1, 'Floral Midi Dress', 'Elegant floral midi dress from LuxeLane collection.', 55.99, 'Dresses', 'product-01.jpg', 20, '2026-11-26 01:14:47.283849+05');


--
-- Name: products_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.products_id_seq', 49, true);


--
-- PostgreSQL database dump complete
--

\unrestrict 2XO88MJ0JihSmSeWtoFhVrhc6BdFLcHyHiSMz5d1BheFdfeDm3EdCwt6DiM0KKN


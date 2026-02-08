--
-- PostgreSQL database dump
--

-- Dumped from database version 15.10 (Postgres.app)
-- Dumped by pg_dump version 17.2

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
-- Name: uuid-ossp; Type: EXTENSION; Schema: -; Owner: -
--

CREATE EXTENSION IF NOT EXISTS "uuid-ossp" WITH SCHEMA public;


--
-- Name: EXTENSION "uuid-ossp"; Type: COMMENT; Schema: -; Owner: 
--

COMMENT ON EXTENSION "uuid-ossp" IS 'generate universally unique identifiers (UUIDs)';


--
-- Name: countries_currency_enum; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public.countries_currency_enum AS ENUM (
    'USD',
    'EUR',
    'XOF',
    'CAD',
    'MAD'
);


ALTER TYPE public.countries_currency_enum OWNER TO postgres;

--
-- Name: countries_status_enum; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public.countries_status_enum AS ENUM (
    'ACTIVE',
    'INACTIVE'
);


ALTER TYPE public.countries_status_enum OWNER TO postgres;

--
-- Name: orders_status_enum; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public.orders_status_enum AS ENUM (
    'PENDING',
    'COMPLETED',
    'FAILED'
);


ALTER TYPE public.orders_status_enum OWNER TO postgres;

--
-- Name: paiement_channel_enum; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public.paiement_channel_enum AS ENUM (
    'MOBILE_MONEY',
    'CARD_PAYMENT'
);


ALTER TYPE public.paiement_channel_enum OWNER TO postgres;

--
-- Name: paiement_status_enum; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public.paiement_status_enum AS ENUM (
    'PENDING',
    'COMPLETED',
    'FAILED'
);


ALTER TYPE public.paiement_status_enum OWNER TO postgres;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: bon_enseignes; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.bon_enseignes (
    "bonsId" uuid NOT NULL,
    "enseignesId" uuid NOT NULL
);


ALTER TABLE public.bon_enseignes OWNER TO postgres;

--
-- Name: bons; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.bons (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    code character varying NOT NULL,
    description character varying NOT NULL,
    amount numeric(10,2) NOT NULL,
    "isUsed" boolean DEFAULT false NOT NULL,
    currency character varying NOT NULL,
    "qrCode" character varying NOT NULL,
    "createdAt" timestamp without time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now() NOT NULL
);

ALTER TABLE public.bons OWNER TO postgres;

--
-- Name: categories; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.categories (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    name character varying NOT NULL,
    "createdAt" timestamp without time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now() NOT NULL
);
 

ALTER TABLE public.categories OWNER TO postgres;

--
-- Name: categories_enseignes_enseignes; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.categories_enseignes_enseignes (
    "categoriesId" uuid NOT NULL,
    "enseignesId" uuid NOT NULL
);


ALTER TABLE public.categories_enseignes_enseignes OWNER TO postgres;

--
-- Name: countries; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.countries (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    name character varying NOT NULL,
    code character varying NOT NULL,
    currency public.countries_currency_enum NOT NULL,
    status public.countries_status_enum NOT NULL,
    "createdAt" timestamp without time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now() NOT NULL,
    "isoCode" character varying,
    flag character varying
);


ALTER TABLE public.countries OWNER TO postgres;

--
-- Name: enseignes; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.enseignes (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    name character varying NOT NULL,
    "partenaireId" uuid NOT NULL,
    "createdAt" timestamp without time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now() NOT NULL,
    "countryId" uuid NOT NULL,
    logo character varying,
    prices jsonb,
    "isActive" boolean DEFAULT true NOT NULL
);


ALTER TABLE public.enseignes OWNER TO postgres;

--
-- Name: enseignes_categories; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.enseignes_categories (
    "enseigneId" uuid NOT NULL,
    "categoryId" uuid NOT NULL
);


ALTER TABLE public.enseignes_categories OWNER TO postgres;

--
-- Name: enseignes_categories_categories; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.enseignes_categories_categories (
    "enseignesId" uuid NOT NULL,
    "categoriesId" uuid NOT NULL
);


ALTER TABLE public.enseignes_categories_categories OWNER TO postgres;

--
-- Name: enseignes_category_categories; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.enseignes_category_categories (
    "enseignesId" uuid NOT NULL,
    "categoriesId" uuid NOT NULL
);


ALTER TABLE public.enseignes_category_categories OWNER TO postgres;

--
-- Name: orders; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.orders (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    amount integer NOT NULL,
    status public.orders_status_enum DEFAULT 'PENDING'::public.orders_status_enum NOT NULL,
    "enseigneId" uuid NOT NULL,
    "bonId" uuid,
    "userId" uuid,
    "user" jsonb,
    "createdAt" integer NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now() NOT NULL,
    email character varying,
    phone_number character varying,
    "countryId" character varying NOT NULL
);


ALTER TABLE public.orders OWNER TO postgres;

--
-- Name: orders_createdAt_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public."orders_createdAt_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public."orders_createdAt_seq" OWNER TO postgres;

--
-- Name: orders_createdAt_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."orders_createdAt_seq" OWNED BY public.orders."createdAt";


--
-- Name: paiement; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.paiement (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    amount character varying,
    amount_before_sending character varying,
    amount_after_sending character varying,
    receiver_phone_number character varying,
    fees character varying,
    channel public.paiement_channel_enum,
    reference_operateur character varying,
    reference_marchand character varying,
    partner_transaction_id character varying,
    message character varying,
    aggregator_name character varying,
    country character varying DEFAULT 'CI'::character varying,
    receiver_country character varying DEFAULT 'CI'::character varying,
    currency character varying DEFAULT 'EUR'::character varying,
    receiver_currency character varying DEFAULT 'XOF'::character varying,
    "senderOperateur" character varying,
    promo_code character varying,
    reference character varying NOT NULL,
    status public.paiement_status_enum DEFAULT 'PENDING'::public.paiement_status_enum NOT NULL,
    processor_response jsonb,
    "createdAt" timestamp without time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now() NOT NULL,
    order_id uuid NOT NULL
);


ALTER TABLE public.paiement OWNER TO postgres;

--
-- Name: partenaires; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.partenaires (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    name character varying NOT NULL,
    email character varying,
    "phoneNumber" character varying,
    "countryId" character varying NOT NULL,
    "createdAt" timestamp without time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.partenaires OWNER TO postgres;

--
-- Name: users; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.users (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    email character varying NOT NULL,
    password character varying,
    "isActive" boolean DEFAULT true NOT NULL,
    "isAdmin" boolean DEFAULT false NOT NULL,
    "phoneNumber" character varying NOT NULL,
    country_id uuid NOT NULL,
    salt character varying,
    extras jsonb,
    "createdAt" timestamp without time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.users OWNER TO postgres;

--
-- Name: orders createdAt; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.orders ALTER COLUMN "createdAt" SET DEFAULT nextval('public."orders_createdAt_seq"'::regclass);


--
-- Data for Name: bon_enseignes; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.bon_enseignes ("bonsId", "enseignesId") FROM stdin;
\.


--
-- Data for Name: bons; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.bons (id, code, description, amount, "isUsed", currency, "qrCode", "createdAt", "updatedAt") FROM stdin;
\.


--
-- Data for Name: categories; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.categories (id, name, "createdAt", "updatedAt") FROM stdin;
53e20d30-b2c5-4f6e-a9c1-7ccb9dcad2aa	Alimentaire	2025-12-22 04:58:57.072046	2025-12-22 04:58:57.072046
6bd5d8b3-598c-40af-975a-ebf72a843443	Supermarché	2025-12-22 04:59:07.816228	2025-12-22 04:59:07.816228
c4015b63-acf1-46a4-be7e-f2ad6f771674	Amenagement	2025-12-22 04:59:23.469443	2025-12-22 04:59:23.469443
1ee01f9b-fa94-412d-88ba-b85479e62d38	Electromenager	2025-12-22 04:59:44.444248	2025-12-22 04:59:44.444248
4e06d00e-804f-453f-9efe-731814c3a2d3	Mode	2025-12-22 04:59:53.680656	2025-12-22 04:59:53.680656
ce043d0b-d5c0-4ba3-b367-a0e10a1b2b2b	Sport	2025-12-22 04:59:57.274353	2025-12-22 04:59:57.274353
03bbf6c5-19e8-43b1-9621-344c0ed75654	Volume internet	2025-12-22 05:13:50.088658	2025-12-22 05:13:50.088658
623337a5-31ac-4d05-82e4-d659c3702577	Prépayé	2025-12-22 05:14:03.160584	2025-12-22 05:14:03.160584
41d74434-ded2-4f1a-bb0b-d62a46d20fa4	Crédit appel	2025-12-22 05:14:13.509113	2025-12-22 05:14:13.509113
c84eb9e3-865c-4d0f-88dc-697fe6aa761a	Facture	2025-12-22 05:15:18.926537	2025-12-22 05:15:18.926537
023517fb-7889-4c93-a3cf-413c96b9a9de	Postpayé	2025-12-22 05:15:24.799555	2025-12-22 05:15:24.799555
0d076128-3809-4e1d-a30a-941db3757463	Communication	2025-12-22 05:15:43.167484	2025-12-22 05:15:43.167484
0ac02371-e569-4aa8-8c4b-2e3e3d345bfc	Electricité	2025-12-22 05:15:51.296867	2025-12-22 05:15:51.296867
\.


--
-- Data for Name: categories_enseignes_enseignes; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.categories_enseignes_enseignes ("categoriesId", "enseignesId") FROM stdin;
\.


--
-- Data for Name: countries; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.countries (id, name, code, currency, status, "createdAt", "updatedAt", "isoCode", flag) FROM stdin;
79de27d3-533a-424c-ad30-879948ad6eca	Côte d'Ivoire	CI	XOF	ACTIVE	2025-12-22 04:24:56.514194	2025-12-22 04:24:56.514194	+225	\N
722789d1-3ef1-4830-959b-abca1f1beeac	France	FR	EUR	ACTIVE	2025-12-22 04:25:29.101276	2025-12-22 04:25:29.101276	+33	\N
\.


--
-- Data for Name: enseignes; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.enseignes (id, name, "partenaireId", "createdAt", "updatedAt", "countryId", logo, prices, "isActive") FROM stdin;
\.


--
-- Data for Name: enseignes_categories; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.enseignes_categories ("enseigneId", "categoryId") FROM stdin;
\.


--
-- Data for Name: enseignes_categories_categories; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.enseignes_categories_categories ("enseignesId", "categoriesId") FROM stdin;
\.


--
-- Data for Name: enseignes_category_categories; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.enseignes_category_categories ("enseignesId", "categoriesId") FROM stdin;
\.


--
-- Data for Name: orders; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.orders (id, amount, status, "enseigneId", "bonId", "userId", "user", "createdAt", "updatedAt", email, phone_number, "countryId") FROM stdin;
\.


--
-- Data for Name: paiement; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.paiement (id, amount, amount_before_sending, amount_after_sending, receiver_phone_number, fees, channel, reference_operateur, reference_marchand, partner_transaction_id, message, aggregator_name, country, receiver_country, currency, receiver_currency, "senderOperateur", promo_code, reference, status, processor_response, "createdAt", "updatedAt", order_id) FROM stdin;
\.


--
-- Data for Name: partenaires; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.partenaires (id, name, email, "phoneNumber", "countryId", "createdAt", "updatedAt") FROM stdin;
15b7d85b-c33d-4c48-bfb4-b87077bdc948	Prizy CI	\N	\N	79de27d3-533a-424c-ad30-879948ad6eca	2025-12-22 05:12:09.413619	2025-12-22 05:12:09.413619
9d6f56b5-1b37-4b7c-a29b-39a4d946f3a3	Reloadly	\N	\N	79de27d3-533a-424c-ad30-879948ad6eca	2025-12-22 05:12:34.543396	2025-12-22 05:12:34.543396
2c5efbf3-5545-49ea-b1b6-65066f58efda	Zendit	\N	\N	79de27d3-533a-424c-ad30-879948ad6eca	2025-12-22 05:12:58.313876	2025-12-22 05:12:58.313876
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.users (id, email, password, "isActive", "isAdmin", "phoneNumber", country_id, salt, extras, "createdAt", "updatedAt") FROM stdin;
\.


--
-- Name: orders_createdAt_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."orders_createdAt_seq"', 1, false);


--
-- Name: categories PK_24dbc6126a28ff948da33e97d3b; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.categories
    ADD CONSTRAINT "PK_24dbc6126a28ff948da33e97d3b" PRIMARY KEY (id);


--
-- Name: bon_enseignes PK_24e0075dd47c22b50b9ff140723; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bon_enseignes
    ADD CONSTRAINT "PK_24e0075dd47c22b50b9ff140723" PRIMARY KEY ("bonsId", "enseignesId");


--
-- Name: enseignes_categories PK_737093cf3ccbf6507bb1cd166c0; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.enseignes_categories
    ADD CONSTRAINT "PK_737093cf3ccbf6507bb1cd166c0" PRIMARY KEY ("enseigneId", "categoryId");


--
-- Name: enseignes_categories_categories PK_974dee1b19fcd7f0c1d2da83e89; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.enseignes_categories_categories
    ADD CONSTRAINT "PK_974dee1b19fcd7f0c1d2da83e89" PRIMARY KEY ("enseignesId", "categoriesId");


--
-- Name: partenaires PK_9f4fada50320f4907b4f52cc3c5; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.partenaires
    ADD CONSTRAINT "PK_9f4fada50320f4907b4f52cc3c5" PRIMARY KEY (id);


--
-- Name: users PK_a3ffb1c0c8416b9fc6f907b7433; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY (id);


--
-- Name: enseignes PK_a54642c74767386e2270161901e; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.enseignes
    ADD CONSTRAINT "PK_a54642c74767386e2270161901e" PRIMARY KEY (id);


--
-- Name: orders PK_aea1e18f5054f22244c8f0fcf0b; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.orders
    ADD CONSTRAINT "PK_aea1e18f5054f22244c8f0fcf0b" PRIMARY KEY (id, "createdAt");


--
-- Name: countries PK_b2d7006793e8697ab3ae2deff18; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.countries
    ADD CONSTRAINT "PK_b2d7006793e8697ab3ae2deff18" PRIMARY KEY (id);


--
-- Name: categories_enseignes_enseignes PK_c2e661f095bbcc505672b4e9dc3; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.categories_enseignes_enseignes
    ADD CONSTRAINT "PK_c2e661f095bbcc505672b4e9dc3" PRIMARY KEY ("categoriesId", "enseignesId");


--
-- Name: bons PK_cc643bb0ca614eca8043bd65c33; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bons
    ADD CONSTRAINT "PK_cc643bb0ca614eca8043bd65c33" PRIMARY KEY (id);


--
-- Name: paiement PK_decd14b2547ef2439fe89652b06; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.paiement
    ADD CONSTRAINT "PK_decd14b2547ef2439fe89652b06" PRIMARY KEY (id);


--
-- Name: enseignes_category_categories PK_ea93ee1814df697b92039c3b5a0; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.enseignes_category_categories
    ADD CONSTRAINT "PK_ea93ee1814df697b92039c3b5a0" PRIMARY KEY ("enseignesId", "categoriesId");


--
-- Name: IDX_1159869795605c444f0be19149; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "IDX_1159869795605c444f0be19149" ON public.enseignes_categories_categories USING btree ("enseignesId");


--
-- Name: IDX_2d20dd014b6b9302ff5334d44a; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "IDX_2d20dd014b6b9302ff5334d44a" ON public.enseignes_categories USING btree ("enseigneId");


--
-- Name: IDX_48c6cdf405ab5167a4a4f0a84c; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "IDX_48c6cdf405ab5167a4a4f0a84c" ON public.enseignes_category_categories USING btree ("categoriesId");


--
-- Name: IDX_6be0989563fd487b3e5678a301; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "IDX_6be0989563fd487b3e5678a301" ON public.categories_enseignes_enseignes USING btree ("categoriesId");


--
-- Name: IDX_6ef52a8d8a1b866253d52466c1; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "IDX_6ef52a8d8a1b866253d52466c1" ON public.enseignes_categories_categories USING btree ("categoriesId");


--
-- Name: IDX_75167953d2425e06b389e763b9; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "IDX_75167953d2425e06b389e763b9" ON public.enseignes_categories USING btree ("categoryId");


--
-- Name: IDX_7e54b2f7b9232c234b91ba7217; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "IDX_7e54b2f7b9232c234b91ba7217" ON public.enseignes_category_categories USING btree ("enseignesId");


--
-- Name: IDX_9ab2ecff8417d1a98742365194; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "IDX_9ab2ecff8417d1a98742365194" ON public.bon_enseignes USING btree ("bonsId");


--
-- Name: IDX_abd65e51b8394aa11d14053fef; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "IDX_abd65e51b8394aa11d14053fef" ON public.bon_enseignes USING btree ("enseignesId");


--
-- Name: IDX_fdf083c447ca9c7390cd43d261; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "IDX_fdf083c447ca9c7390cd43d261" ON public.categories_enseignes_enseignes USING btree ("enseignesId");


--
-- Name: enseignes_categories_categories FK_1159869795605c444f0be191492; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.enseignes_categories_categories
    ADD CONSTRAINT "FK_1159869795605c444f0be191492" FOREIGN KEY ("enseignesId") REFERENCES public.enseignes(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: enseignes_categories FK_2d20dd014b6b9302ff5334d44a8; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.enseignes_categories
    ADD CONSTRAINT "FK_2d20dd014b6b9302ff5334d44a8" FOREIGN KEY ("enseigneId") REFERENCES public.enseignes(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: enseignes_category_categories FK_48c6cdf405ab5167a4a4f0a84ca; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.enseignes_category_categories
    ADD CONSTRAINT "FK_48c6cdf405ab5167a4a4f0a84ca" FOREIGN KEY ("categoriesId") REFERENCES public.categories(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: categories_enseignes_enseignes FK_6be0989563fd487b3e5678a301c; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.categories_enseignes_enseignes
    ADD CONSTRAINT "FK_6be0989563fd487b3e5678a301c" FOREIGN KEY ("categoriesId") REFERENCES public.categories(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: enseignes FK_6d222a2bc7c815632c0bf288c43; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.enseignes
    ADD CONSTRAINT "FK_6d222a2bc7c815632c0bf288c43" FOREIGN KEY ("countryId") REFERENCES public.countries(id);


--
-- Name: enseignes_categories_categories FK_6ef52a8d8a1b866253d52466c1d; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.enseignes_categories_categories
    ADD CONSTRAINT "FK_6ef52a8d8a1b866253d52466c1d" FOREIGN KEY ("categoriesId") REFERENCES public.categories(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: enseignes_categories FK_75167953d2425e06b389e763b98; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.enseignes_categories
    ADD CONSTRAINT "FK_75167953d2425e06b389e763b98" FOREIGN KEY ("categoryId") REFERENCES public.categories(id);


--
-- Name: enseignes_category_categories FK_7e54b2f7b9232c234b91ba72176; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.enseignes_category_categories
    ADD CONSTRAINT "FK_7e54b2f7b9232c234b91ba72176" FOREIGN KEY ("enseignesId") REFERENCES public.enseignes(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: bon_enseignes FK_9ab2ecff8417d1a98742365194e; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bon_enseignes
    ADD CONSTRAINT "FK_9ab2ecff8417d1a98742365194e" FOREIGN KEY ("bonsId") REFERENCES public.bons(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: bon_enseignes FK_abd65e51b8394aa11d14053fef4; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bon_enseignes
    ADD CONSTRAINT "FK_abd65e51b8394aa11d14053fef4" FOREIGN KEY ("enseignesId") REFERENCES public.enseignes(id);


--
-- Name: enseignes FK_ec9d94cc3d64c58a295dc0c488c; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.enseignes
    ADD CONSTRAINT "FK_ec9d94cc3d64c58a295dc0c488c" FOREIGN KEY ("partenaireId") REFERENCES public.partenaires(id);


--
-- Name: categories_enseignes_enseignes FK_fdf083c447ca9c7390cd43d2611; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.categories_enseignes_enseignes
    ADD CONSTRAINT "FK_fdf083c447ca9c7390cd43d2611" FOREIGN KEY ("enseignesId") REFERENCES public.enseignes(id);


--
-- PostgreSQL database dump complete
--


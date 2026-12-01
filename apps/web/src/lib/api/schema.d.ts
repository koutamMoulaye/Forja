/**
 * Types of the Forja API, generated from docs/openapi.json by `pnpm api:generate`.
 * Do not edit by hand: regenerate after `forja openapi`.
 */

export type paths = {
    "/audit": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Journal d'audit de l'instance
         * @description Toutes les entrées, par page, avec les mêmes filtres que celui d'un projet. Réservé à l'administrateur de l'instance.
         */
        get: operations["instance_audit_audit_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/api-keys": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Lister ses clés API
         * @description Clés API personnelles (préfixe seulement, jamais le secret). Tout utilisateur authentifié.
         */
        get: operations["list_api_keys_auth_api_keys_get"];
        put?: never;
        /**
         * Créer une clé API
         * @description La clé complète (fja_…) n'est affichée qu'une fois ; à envoyer en en-tête X-API-Key ou Authorization: Bearer. Tout utilisateur authentifié.
         */
        post: operations["create_api_key_auth_api_keys_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/api-keys/{key_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Révoquer une clé API
         * @description La clé est refusée immédiatement. Tout utilisateur authentifié.
         */
        delete: operations["revoke_api_key_auth_api_keys__key_id__delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/invitations/lookup": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Lire une invitation
         * @description Où mène un lien d'inscription : valide (e-mail, rôle, projet), expirée, révoquée, déjà utilisée ou inconnue. Le jeton passe dans le corps, jamais dans une URL. Public (sans authentification).
         */
        post: operations["lookup_invitation_auth_invitations_lookup_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/login": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Se connecter
         * @description Email et mot de passe : renvoie un jeton d'accès (15 min) et un jeton de rafraîchissement à usage unique. Après plusieurs échecs, le compte et l'adresse IP sont verrouillés temporairement (429, en-tête Retry-After). Public (sans authentification).
         */
        post: operations["login_auth_login_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/logout": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Se déconnecter
         * @description Révoque la session en cours. Tout utilisateur authentifié.
         */
        post: operations["logout_auth_logout_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/me": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Utilisateur connecté
         * @description Compte, mode d'authentification et rôle dans chaque projet. Tout utilisateur authentifié.
         */
        get: operations["me_auth_me_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/password": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Changer son mot de passe
         * @description Obligatoire après la première connexion. Révoque les autres sessions et renvoie une nouvelle paire de jetons. Tout utilisateur authentifié.
         */
        post: operations["change_password_auth_password_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/refresh": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Rafraîchir les jetons
         * @description Échange un jeton de rafraîchissement contre une nouvelle paire ; réutiliser un jeton déjà utilisé révoque la session. Public (sans authentification).
         */
        post: operations["refresh_auth_refresh_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/register": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Créer son compte depuis une invitation
         * @description Jeton d'invitation à usage unique et mot de passe (mode multi). Renvoie une paire de jetons. Public (sans authentification).
         */
        post: operations["register_auth_register_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/users": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Lister les utilisateurs
         * @description Tous les comptes. Réservé à l'administrateur de l'instance.
         */
        get: operations["list_users_auth_users_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/connections/{connection_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Connexion
         * @description Paramètres, sources alimentées, planification, dernier test. Rôles : admin, engineer.
         */
        get: operations["get_connection_connections__connection_id__get"];
        put?: never;
        post?: never;
        /**
         * Supprimer une connexion
         * @description Ses sources restent, avec leurs versions, mais ne sont plus chargées ; leurs planifications sont supprimées. Rôles : admin, engineer.
         */
        delete: operations["delete_connection_connections__connection_id__delete"];
        options?: never;
        head?: never;
        /**
         * Modifier une connexion
         * @description Nom, paramètres ou identifiants ; un identifiant absent est conservé, vide il est supprimé. Rôles : admin, engineer.
         */
        patch: operations["update_connection_connections__connection_id__patch"];
        trace?: never;
    };
    "/connections/{connection_id}/explore": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Explorer une base de données
         * @description Schémas, tables et vues, colonnes et types (et leur type Bronze), nombre de lignes estimé, clé primaire, colonnes curseur proposées pour l'incrémental. Rôles : admin, engineer.
         */
        get: operations["explore_connection_connections__connection_id__explore_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/connections/{connection_id}/import": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Sélectionner les tables à charger
         * @description Tables (mode complet ou incrémental sur une colonne curseur) ou endpoints ; chacun devient une source Forja au premier chargement, lancé aussitôt si load_now. Les noms viennent de l'introspection de la base, jamais d'une saisie libre. Rôles : admin, engineer.
         */
        post: operations["import_objects_connections__connection_id__import_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/connections/{connection_id}/load": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Charger maintenant
         * @description Run load : extraction par lots vers Bronze (les sources incrémentales ne lisent que les nouvelles lignes), profil et plan ; avec chain, Silver, Gold, data marts publiés et serving selon les plans approuvés. 409 si un chargement est en cours. Rôles : admin, engineer.
         */
        post: operations["load_connection_connections__connection_id__load_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/connections/{connection_id}/schedule": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Planification d'une connexion
         * @description null si les chargements sont manuels. Rôles : admin, engineer.
         */
        get: operations["get_connection_schedule_connections__connection_id__schedule_get"];
        /**
         * Planifier une connexion
         * @description Toutes ses sources sont chargées puis Silver, Gold, data marts et serving sont reconstruits selon les plans approuvés. Pas de chevauchement, rattrapage unique après un arrêt, notification en cas d'échec. Rôles : admin, engineer.
         */
        put: operations["set_connection_schedule_connections__connection_id__schedule_put"];
        post?: never;
        /**
         * Retirer la planification d'une connexion
         * @description Les chargements redeviennent manuels. Rôles : admin, engineer.
         */
        delete: operations["delete_connection_schedule_connections__connection_id__schedule_delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/connections/{connection_id}/test": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Tester une connexion
         * @description Résultat conservé (last_test). Rôles : admin, engineer.
         */
        post: operations["test_connection_connections__connection_id__test_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/events": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Flux d'événements (Server-Sent Events)
         * @description text/event-stream : ready (nombre de non lues), notification (une nouvelle notification), job (un run que l'appelant peut suivre change d'état ou progresse), ping toutes les 15 s. Le flux se ferme à l'expiration du jeton d'accès ou à la révocation de la session ; le client se reconnecte. Tout utilisateur authentifié.
         */
        get: operations["events_events_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/health": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * État du service
         * @description Version et disponibilité de l'API. Public (sans authentification).
         */
        get: operations["health_health_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/mart-requests/{mart_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Détail d'une demande
         * @description Versions avec chemin utilisé (parseur ou LLM), taille du contexte, MartSpec, question en retour, résumé, SQL, aperçu et contrôles. Auteur ou engineer.
         */
        get: operations["get_mart_request_mart_requests__mart_id__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/mart-requests/{mart_id}/answer": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Répondre à l'agent
         * @description Index d'option ou texte libre : nouvelle version (run). Auteur de la demande.
         */
        post: operations["answer_mart_request_mart_requests__mart_id__answer_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/mart-requests/{mart_id}/approve": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Approuver un data mart
         * @description Lance la publication : modèle dbt mart_<nom>, serving, exports. Rôles : admin, engineer.
         */
        post: operations["approve_mart_request_mart_requests__mart_id__approve_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/mart-requests/{mart_id}/correct": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Corriger un terme de l'aperçu
         * @description Un terme souligné du résumé (mesure, découpage, axe, période, filtre, limite) prend l'une de ses options : nouvelle version (run) prévisualisée telle quelle, sans LLM. Auteur de la demande.
         */
        post: operations["correct_mart_request_mart_requests__mart_id__correct_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/mart-requests/{mart_id}/refine": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Affiner un data mart
         * @description « ajoute le nombre de commandes », « seulement le T1 » : nouvelle version (run). Auteur de la demande.
         */
        post: operations["refine_mart_request_mart_requests__mart_id__refine_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/mart-requests/{mart_id}/reject": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Rejeter une demande
         * @description Avec un motif. Auteur de la demande ou engineer.
         */
        post: operations["reject_mart_request_mart_requests__mart_id__reject_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/mart-requests/{mart_id}/validate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Valider l'aperçu
         * @description Avec la destination choisie (Power BI, Superset, CSV, Parquet). Publie le data mart (run), ou attend l'approbation d'un engineer si FORJA_MART_REQUIRE_APPROVAL=true ; un engineer qui valide sa propre demande l'approuve du même coup. Refusé si un contrôle est en erreur. Auteur.
         */
        post: operations["validate_mart_request_mart_requests__mart_id__validate_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/notifications": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Mes notifications
         * @description Les plus récentes d'abord, par page (limit, offset), toutes ou non lues seulement ; unread donne le nombre de non lues. Run terminé ou en échec, plan à revoir, data mart à approuver, approuvé, rejeté (avec le motif) ou publié, réponse de l'agent prête. Tout utilisateur authentifié.
         */
        get: operations["list_notifications_notifications_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/notifications/read": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Marquer des notifications comme lues
         * @description Celles dont les identifiants sont donnés, toutes sans identifiant. Tout utilisateur authentifié.
         */
        post: operations["read_notifications_notifications_read_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/projects": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Lister ses projets
         * @description Projets dont l'appelant est membre. Tout utilisateur authentifié.
         */
        get: operations["list_projects_projects_get"];
        put?: never;
        /**
         * Créer un projet
         * @description Le créateur en devient admin ; le workspace local est créé. Réservé à l'administrateur de l'instance.
         */
        post: operations["create_project_projects_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/projects/{project_id}/agent/overview": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Accueil de l'agent
         * @description Date du dernier build Gold réussi et questions suggérées, écrites depuis la couche sémantique et comprises par le parseur seul (aperçu immédiat). Rôles : admin, engineer, analyst.
         */
        get: operations["agent_overview_projects__project_id__agent_overview_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/projects/{project_id}/audit": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Journal d'audit du projet
         * @description Qui a fait quoi, quand, sur quel objet, les plus récents d'abord, par page (limit, offset). Filtres : utilisateur (« système » pour les actions sans utilisateur), action, type d'objet, date de début, texte ; facets donne les valeurs des filtres sur tout le journal. Rôle : admin du projet.
         */
        get: operations["project_audit_projects__project_id__audit_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/projects/{project_id}/connections": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Connexions du projet
         * @description Bases de données et API REST, leurs sources, leur planification, le chargement en cours. Les identifiants ne sont jamais renvoyés (secrets_set). Rôles : admin, engineer.
         */
        get: operations["list_connections_projects__project_id__connections_get"];
        put?: never;
        /**
         * Créer une connexion
         * @description PostgreSQL, MySQL/MariaDB, SQL Server ou API REST. Les identifiants sont chiffrés (AES-256-GCM, clé dans FORJA_SECRETS_DIR), jamais renvoyés, journalisés ni transmis au modèle de langage. Une API sur une adresse privée ou locale est refusée sauf autorisation de l'administrateur. Rôles : admin, engineer.
         */
        post: operations["create_connection_projects__project_id__connections_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/projects/{project_id}/connections/preview": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Aperçu d'une API REST
         * @description Première page d'un endpoint : chemin des enregistrements (détecté s'il n'est pas donné), colonnes aplaties, tables enfants des listes imbriquées et relations proposées. Rôles : admin, engineer.
         */
        post: operations["preview_api_projects__project_id__connections_preview_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/projects/{project_id}/connections/test": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Tester une configuration
         * @description Avant de l'enregistrer : connexion, version du serveur, compte en lecture seule. Rôles : admin, engineer.
         */
        post: operations["test_draft_connection_projects__project_id__connections_test_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/projects/{project_id}/counters": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Compteurs de la barre latérale
         * @description Ce qui attend quelqu'un, en une requête : plans Silver et plan Gold à revoir, data marts à approuver (engineers), aperçus à vérifier (les siens, ou tous avec mart.read_all). Rôles : admin, engineer, analyst.
         */
        get: operations["get_counters_projects__project_id__counters_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/projects/{project_id}/gold-plan": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Plan Gold
         * @description Dimensions, faits, mesures, validation ; dernière version ou version donnée. Rôles : admin, engineer.
         */
        get: operations["get_gold_plan_projects__project_id__gold_plan_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * Modifier le plan Gold
         * @description Sections entières ou changements ciblés (SCD, mesures) : crée un brouillon. Rôles : admin, engineer.
         */
        patch: operations["patch_gold_plan_projects__project_id__gold_plan_patch"];
        trace?: never;
    };
    "/projects/{project_id}/gold-plan/adopt": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Adopter la proposition de l'IA
         * @description Crée une nouvelle version brouillon à partir de la proposition alternative gardée dans un run « Améliorer avec l'IA » (run_id) ; la version précédente reste dans l'historique. Rôles : admin, engineer.
         */
        post: operations["adopt_gold_plan_projects__project_id__gold_plan_adopt_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/projects/{project_id}/gold-plan/approve": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Approuver le plan Gold
         * @description Refusé tant que la validation signale des erreurs. Rôles : admin, engineer.
         */
        post: operations["approve_gold_plan_projects__project_id__gold_plan_approve_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/projects/{project_id}/gold-plan/issues": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Validation du plan Gold
         * @description Contrôles du dernier plan recalculés avec les relations et les tables actuelles : une relation confirmée depuis la proposition lève son erreur. Le plan n'est pas modifié. Rôles : admin, engineer.
         */
        get: operations["get_gold_plan_issues_projects__project_id__gold_plan_issues_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/projects/{project_id}/gold-plan/llm-estimate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Estimation d'une proposition par l'IA
         * @description Taille du contexte envoyé (réduit à partir de 4 sources, et sans réduction) et durée estimée : tokens divisés par le débit mesuré sur les appels précédents du même modèle ; durée absente tant que le modèle n'a pas été mesuré. « available » est faux sans fournisseur d'IA. Rôles : admin, engineer.
         */
        get: operations["get_llm_estimate_projects__project_id__gold_plan_llm_estimate_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/projects/{project_id}/gold-plan/propose": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Proposer un modèle Gold
         * @description Run gold_proposal (LLM configuré, sinon règles) ; la version du plan proposé est dans result.gold_plan_version. Rôles : admin, engineer.
         */
        post: operations["propose_gold_plan_projects__project_id__gold_plan_propose_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/projects/{project_id}/gold-plans": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Historique du plan Gold
         * @description Toutes les versions. Rôles : admin, engineer.
         */
        get: operations["list_gold_plans_projects__project_id__gold_plans_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/projects/{project_id}/graph": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Graphe du pipeline
         * @description Tout ce que dessine le canvas en un appel : nœuds (sources, tables nettoyées, dimensions, faits, data marts, destinations) avec leur état normalisé, compteurs, score qualité, données personnelles et run en cours ; liens de lignée, de relation (avec la confiance) et de publication ; compteurs par compartiment. Réponse avec ETag : renvoyer If-None-Match pour recevoir 304 si rien n'a changé. Un analyst ne voit que le modèle en étoile, les data marts publiés qu'il peut lire et les destinations. Rôles : admin, engineer, analyst.
         */
        get: operations["get_graph_projects__project_id__graph_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/projects/{project_id}/invitations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Lister les invitations
         * @description Invitations envoyées et acceptées (sans les jetons). Rôle : admin du projet.
         */
        get: operations["list_invitations_projects__project_id__invitations_get"];
        put?: never;
        /**
         * Inviter un utilisateur
         * @description Mode multi. Un compte existant est ajouté directement ; sinon un jeton d'inscription à usage unique est renvoyé une fois. Rôle : admin du projet.
         */
        post: operations["invite_projects__project_id__invitations_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/projects/{project_id}/invitations/{invitation_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Révoquer une invitation
         * @description Une invitation pas encore acceptée : son lien d'inscription cesse de marcher. Rôle : admin du projet.
         */
        delete: operations["revoke_invitation_projects__project_id__invitations__invitation_id__delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/projects/{project_id}/mart-requests": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Lister les demandes de data mart
         * @description Les siennes ; toutes pour un engineer. Les plus récemment modifiées d'abord, par page (limit, offset), filtrables par statut. versions=latest (par défaut) ne garde que la dernière version de chaque demande, et la dernière avec un aperçu ; versions=all les renvoie toutes, comme le détail d'une demande. Rôles : admin, engineer, analyst.
         */
        get: operations["list_mart_requests_projects__project_id__mart_requests_get"];
        put?: never;
        /**
         * Demander un data mart
         * @description Demande en français ; l'agent la traite dans un run (202) : aperçu de vérification, question en retour ou refus dans la dernière version de la demande. Rôles : admin, engineer, analyst.
         */
        post: operations["create_mart_request_projects__project_id__mart_requests_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/projects/{project_id}/members": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Lister les membres
         * @description Membres et rôles. Rôle : admin du projet.
         */
        get: operations["list_members_projects__project_id__members_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/projects/{project_id}/members/{user_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Changer le rôle d'un membre
         * @description Rôles possibles : admin, engineer, analyst. Rôle : admin du projet.
         */
        put: operations["set_member_role_projects__project_id__members__user_id__put"];
        post?: never;
        /**
         * Retirer un membre
         * @description L'utilisateur perd l'accès au projet. Rôle : admin du projet.
         */
        delete: operations["remove_member_projects__project_id__members__user_id__delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/projects/{project_id}/relations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Lister les relations
         * @description Relations entre tables Silver, avec confiance et statut ; filtre status. Rôles : admin, engineer.
         */
        get: operations["list_relations_projects__project_id__relations_get"];
        put?: never;
        /**
         * Déclarer une relation
         * @description Mesurée sur les données puis confirmée ; la cible doit être unique. Rôles : admin, engineer.
         */
        post: operations["add_relation_projects__project_id__relations_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/projects/{project_id}/relations/detect": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Détecter les relations
         * @description Relance la détection (aussi faite à la fin de chaque build_silver). Rôles : admin, engineer.
         */
        post: operations["detect_relations_projects__project_id__relations_detect_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/projects/{project_id}/runs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Lister les runs
         * @description Les plus récents d'abord, par page (limit, offset ; total donne le nombre de runs). Un analyst ne voit que les siens (demandes à l'agent). Rôles : admin, engineer, analyst.
         */
        get: operations["list_runs_projects__project_id__runs_get"];
        put?: never;
        /**
         * Lancer un run
         * @description profile, build_silver, build_gold, export ou gold_proposal ; exécuté en tâche de fond (202). Rôles : admin, engineer.
         */
        post: operations["create_run_projects__project_id__runs_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/projects/{project_id}/schedules": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Planifications du projet
         * @description Prochaine exécution d'abord, avec le fuseau horaire de l'instance. Rôles : admin, engineer.
         */
        get: operations["list_schedules_projects__project_id__schedules_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/projects/{project_id}/schedules/interpret": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Comprendre une planification
         * @description Une phrase (« tous les jours à 6 h », « du lundi au vendredi à 7h30 ») ou une expression cron : sa traduction et ses trois prochaines exécutions. Rôles : admin, engineer.
         */
        post: operations["interpret_schedule_projects__project_id__schedules_interpret_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/projects/{project_id}/semantic-layer": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Couche sémantique
         * @description Métriques (formule, additivité, unité), dimensions, attributs, hiérarchies, synonymes. Les éléments masqués ne sont visibles que des engineers. Rôles : admin, engineer, analyst.
         */
        get: operations["get_semantic_layer_projects__project_id__semantic_layer_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * Modifier la couche sémantique
         * @description Libellés, descriptions, synonymes, masquage : conservés à chaque régénération ; crée une version. Rôles : admin, engineer.
         */
        patch: operations["patch_semantic_layer_projects__project_id__semantic_layer_patch"];
        trace?: never;
    };
    "/projects/{project_id}/semantic-layer/regenerate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Régénérer la couche sémantique
         * @description Depuis le plan Gold appliqué, éditions conservées. Rôles : admin, engineer.
         */
        post: operations["regenerate_projects__project_id__semantic_layer_regenerate_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/projects/{project_id}/semantic-layer/synonym-proposals": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Lister les propositions de synonymes
         * @description Filtre status ; un analyst ne voit que les siennes. Rôles : admin, engineer, analyst.
         */
        get: operations["list_synonym_proposals_projects__project_id__semantic_layer_synonym_proposals_get"];
        put?: never;
        /**
         * Proposer un synonyme
         * @description Par exemple après une question de l'agent ; un engineer le valide. Rôles : admin, engineer, analyst.
         */
        post: operations["propose_synonym_projects__project_id__semantic_layer_synonym_proposals_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/projects/{project_id}/semantic-layer/versions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Versions de la couche sémantique
         * @description Numéros des versions. Rôles : admin, engineer, analyst.
         */
        get: operations["list_semantic_versions_projects__project_id__semantic_layer_versions_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/projects/{project_id}/sources": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Lister les sources
         * @description Avec version courante et score qualité. Rôles : admin, engineer.
         */
        get: operations["list_sources_projects__project_id__sources_get"];
        put?: never;
        /**
         * Charger un fichier
         * @description CSV, Excel (une source par feuille), Parquet ou JSON, en multipart (champ file). Recharger un même nom crée une version ; le fichier est profilé et un plan Silver est proposé. Rôles : admin, engineer.
         */
        post: operations["upload_source_projects__project_id__sources_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/projects/{project_id}/tables": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Lister les tables
         * @description Tables Silver (engineer), Gold et data marts (les siens pour un analyst) que l'appelant peut lire. Rôles : admin, engineer, analyst.
         */
        get: operations["list_tables_projects__project_id__tables_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/projects/{project_id}/uploads": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Ouvrir un téléversement découpé
         * @description Nom et taille du fichier (jusqu'à FORJA_MAX_UPLOAD_MB, 10 Go par défaut). Avec une empreinte (fingerprint), le téléversement inachevé du même fichier est repris au lieu de recommencer. Renvoie la taille des morceaux à envoyer. Rôles : admin, engineer.
         */
        post: operations["create_upload_projects__project_id__uploads_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/relations/{relation_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Détail d'une relation
         * @description Statistiques et explication. Rôles : admin, engineer.
         */
        get: operations["get_relation_relations__relation_id__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/relations/{relation_id}/confirm": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Confirmer une relation
         * @description Seules les relations confirmées servent au modèle Gold. Rôles : admin, engineer.
         */
        post: operations["confirm_relation_relations__relation_id__confirm_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/relations/{relation_id}/reject": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Rejeter une relation
         * @description Décision conservée. Rôles : admin, engineer.
         */
        post: operations["reject_relation_relations__relation_id__reject_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/runs/{run_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Statut d'un run
         * @description Statut, progression, métriques (lignes, tests dbt, appels LLM) et résultat. Un analyst ne lit que ses runs. Rôles : admin, engineer, analyst.
         */
        get: operations["get_run_runs__run_id__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/runs/{run_id}/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Annuler un run
         * @description Un run en file, ou un run LLM en cours (l'appel au modèle est interrompu) ; un build en cours ne s'annule pas. Auteur du run ou engineer.
         */
        post: operations["cancel_run_runs__run_id__cancel_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/runs/{run_id}/logs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Logs d'un run
         * @description Texte horodaté, sortie de dbt comprise. Auteur du run ou engineer.
         */
        get: operations["get_run_logs_runs__run_id__logs_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/settings/connectors": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Adresses autorisées des API
         * @description Adresses privées ou locales (hôtes, IP, plages CIDR) que les connexions API REST peuvent joindre, depuis l'interface et l'environnement. Tout utilisateur authentifié.
         */
        get: operations["get_connector_settings_settings_connectors_get"];
        /**
         * Autoriser des adresses privées
         * @description Protection SSRF : les adresses privées et locales sont refusées par défaut. Réservé à l'administrateur de l'instance.
         */
        put: operations["put_connector_settings_settings_connectors_put"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/settings/llm": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Fournisseur IA
         * @description Fournisseur, modèle et adresse en service, et si une clé API est enregistrée ; une clé n'est jamais renvoyée. editable indique si l'appelant peut le changer. Tout utilisateur authentifié.
         */
        get: operations["get_llm_settings_llm_get"];
        /**
         * Choisir le fournisseur IA
         * @description Ollama, Anthropic, OpenAI ou aucun (heuristiques seules), le modèle et la clé API. Enregistré dans FORJA_SECRETS_DIR, hors du dépôt, et appliqué sans redémarrage ; prime sur les variables FORJA_LLM_*. Réservé à l'administrateur de l'instance.
         */
        put: operations["put_llm_settings_llm_put"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/settings/llm/test": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Tester la connexion IA
         * @description Joint le fournisseur et vérifie que le modèle existe, sans envoyer de donnée. Le résultat est conservé (last_check). Réservé à l'administrateur de l'instance.
         */
        post: operations["test_llm_settings_llm_test_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sources/{source_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Détail d'une source
         * @description Version la plus récente. Rôles : admin, engineer.
         */
        get: operations["get_source_sources__source_id__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sources/{source_id}/plan": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Plan Silver
         * @description Dernière version, ou une version donnée ; chaque règle est expliquée. Rôles : admin, engineer.
         */
        get: operations["get_plan_sources__source_id__plan_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * Modifier le plan Silver
         * @description Type, nom, règle, exclusion, traitement des données personnelles : crée un brouillon. Rôles : admin, engineer.
         */
        patch: operations["patch_plan_sources__source_id__plan_patch"];
        trace?: never;
    };
    "/sources/{source_id}/plan/approve": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Approuver le plan Silver
         * @description Le prochain build_silver l'appliquera. Rôles : admin, engineer.
         */
        post: operations["approve_plan_sources__source_id__plan_approve_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sources/{source_id}/plan/review": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Revue du plan Silver
         * @description Le plan sous forme de règles (conversion, écriture, pseudonymisation, doublons, clé), chacune avec son explication, sa confiance et la décision prise. Paramètre version pour une version antérieure. Rôles : admin, engineer.
         */
        get: operations["get_plan_review_sources__source_id__plan_review_get"];
        put?: never;
        /**
         * Décider des règles du plan
         * @description Valider ou rejeter des règles du dernier brouillon, sans créer de version ; null remet une règle en revue. Une donnée personnelle se modifie, elle ne se rejette pas. Les règles rejetées sont retirées à l'approbation, dans une nouvelle version. Rôles : admin, engineer.
         */
        post: operations["review_plan_sources__source_id__plan_review_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sources/{source_id}/plan/samples": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Aperçu avant et après
         * @description Valeurs d'un échantillon de la dernière version, avant et après les expressions du plan (celles des modèles dbt). Données personnelles masquées pour un engineer, pseudonymisées sinon ; en clair seulement avec FORJA_ALLOW_BRONZE_PREVIEW. Rôles : admin, engineer.
         */
        get: operations["get_plan_samples_sources__source_id__plan_samples_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sources/{source_id}/plans": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Historique du plan Silver
         * @description Toutes les versions. Rôles : admin, engineer.
         */
        get: operations["list_plans_sources__source_id__plans_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sources/{source_id}/preview": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Aperçu Bronze brut
         * @description Lignes brutes, données personnelles en clair : désactivé sauf FORJA_ALLOW_BRONZE_PREVIEW=true. Rôle : admin du projet.
         */
        get: operations["preview_source_sources__source_id__preview_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sources/{source_id}/profile": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Profil d'une source
         * @description Types inférés, nulls, cardinalité, clés candidates, doublons, données personnelles, score qualité ; dernière version par défaut. Rôles : admin, engineer.
         */
        get: operations["get_profile_sources__source_id__profile_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sources/{source_id}/rejects": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Lignes en quarantaine
         * @description Lignes rejetées par le nettoyage, comptées par motif, et les dernières d'entre elles (paramètre run_id pour un run). Données personnelles traitées comme dans les exports. Rôles : admin, engineer.
         */
        get: operations["get_rejects_sources__source_id__rejects_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sources/{source_id}/schedule": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Planification d'une source
         * @description null si elle n'en a pas. Rôles : admin, engineer.
         */
        get: operations["get_source_schedule_sources__source_id__schedule_get"];
        /**
         * Planifier une source
         * @description Une source chargée depuis une connexion ; une source fichier se met à jour par une nouvelle version. Rôles : admin, engineer.
         */
        put: operations["set_source_schedule_sources__source_id__schedule_put"];
        post?: never;
        /**
         * Retirer la planification d'une source
         * @description Les chargements redeviennent manuels. Rôles : admin, engineer.
         */
        delete: operations["delete_source_schedule_sources__source_id__schedule_delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sources/{source_id}/versions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Versions d'une source
         * @description Chaque version avec sa dérive de schéma (colonnes ajoutées, retirées, retypées). Rôles : admin, engineer.
         */
        get: operations["list_versions_sources__source_id__versions_get"];
        put?: never;
        /**
         * Charger une nouvelle version
         * @description Le nom du fichier peut différer ; la dérive de schéma est calculée. Rôles : admin, engineer.
         */
        post: operations["upload_version_sources__source_id__versions_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/synonym-proposals/{proposal_id}/accept": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Accepter un synonyme
         * @description Ajouté à la couche sémantique (nouvelle version). Rôles : admin, engineer.
         */
        post: operations["accept_synonym_synonym_proposals__proposal_id__accept_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/synonym-proposals/{proposal_id}/reject": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Refuser un synonyme
         * @description Décision conservée. Rôles : admin, engineer.
         */
        post: operations["reject_synonym_synonym_proposals__proposal_id__reject_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/tables/{table_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Détail d'une table
         * @description Colonnes, lignes, publication. Rôles : admin, engineer, analyst.
         */
        get: operations["get_table_tables__table_id__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * Publier ou retirer une table
         * @description Inclusion dans la base serving au prochain export. Rôles : admin, engineer.
         */
        patch: operations["update_table_tables__table_id__patch"];
        trace?: never;
    };
    "/tables/{table_id}/export": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Exporter une table
         * @description Parquet ou CSV (UTF-8, séparateur configurable), données personnelles traitées ; toujours pseudonymisées pour un analyst. Rôles : admin, engineer, analyst.
         */
        get: operations["export_table_tables__table_id__export_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/tables/{table_id}/preview": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Aperçu d'une table
         * @description Premières lignes, données personnelles traitées comme à l'export ; toujours pseudonymisées pour un analyst. Rôles : admin, engineer, analyst.
         */
        get: operations["preview_table_tables__table_id__preview_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/uploads/{upload_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * État d'un téléversement
         * @description Octets reçus (pour reprendre après une coupure), statut et run d'ingestion. Rôles : admin, engineer.
         */
        get: operations["get_upload_uploads__upload_id__get"];
        put?: never;
        post?: never;
        /**
         * Abandonner un téléversement
         * @description Supprime les données reçues. Rôles : admin, engineer.
         */
        delete: operations["cancel_upload_uploads__upload_id__delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/uploads/{upload_id}/chunks": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Envoyer un morceau
         * @description Octets bruts (application/octet-stream) écrits à l'offset où s'arrêtent les données reçues ; un autre offset répond 409 avec l'offset attendu. Le dernier morceau complète le fichier. Rôles : admin, engineer.
         */
        put: operations["put_chunk_uploads__upload_id__chunks_put"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/uploads/{upload_id}/complete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Ingérer le fichier téléversé
         * @description Lance un run ingest : lecture en flux par DuckDB vers Bronze, profil, plan Silver. Le fichier temporaire est supprimé ensuite. Rôles : admin, engineer.
         */
        post: operations["complete_upload_uploads__upload_id__complete_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
};
export type webhooks = Record<string, never>;
export type components = {
    schemas: {
        /**
         * Additivity
         * @enum {string}
         */
        Additivity: "additive" | "semi_additive" | "non_additive";
        /** AdoptRequest */
        AdoptRequest: {
            /**
             * Run Id
             * @description Run of a language-model proposal (use_llm = true)
             */
            run_id: string;
        };
        /**
         * AgentOverview
         * @description What the analyst's home page shows before any question.
         */
        AgentOverview: {
            /**
             * Data Updated At
             * @description When the Gold model was last built successfully
             */
            data_updated_at?: string | null;
            /** Gold Run Id */
            gold_run_id?: string | null;
            /** Semantic Version */
            semantic_version?: number | null;
            /**
             * Suggestions
             * @description Questions the parser understands on its own
             */
            suggestions?: string[];
        };
        /**
         * AgentPath
         * @description How the request was understood.
         * @enum {string}
         */
        AgentPath: "parser" | "llm" | "llm_cache";
        /**
         * Aggregation
         * @enum {string}
         */
        Aggregation: "sum" | "avg" | "min" | "max" | "count" | "count_distinct" | "none";
        /**
         * ApiAuth
         * @description How requests authenticate. Secret values live in the connection's secrets.
         */
        ApiAuth: {
            /**
             * Client Id
             * @description oauth2
             */
            client_id?: string | null;
            /**
             * Key In
             * @default header
             * @enum {string}
             */
            key_in: "header" | "query";
            /**
             * Key Name
             * @description api_key: header or query parameter name
             */
            key_name?: string | null;
            /** @default none */
            kind: components["schemas"]["AuthKind"];
            /**
             * Scope
             * @description oauth2
             */
            scope?: string | null;
            /**
             * Token Url
             * @description oauth2
             */
            token_url?: string | null;
            /**
             * Username
             * @description basic
             */
            username?: string | null;
        };
        /**
         * ApiIncremental
         * @description Ask only for records changed since the last load.
         */
        ApiIncremental: {
            /**
             * Cursor Field
             * @description Record field holding the change date or id
             */
            cursor_field: string;
            /** Initial Value */
            initial_value?: string | null;
            /**
             * Lookback Minutes
             * @description Incremental on a date: read again the last N minutes before the cursor (rows committed late); rows already loaded are left out by _row_hash
             * @default 0
             */
            lookback_minutes: number;
            /**
             * Lookback Values
             * @description Incremental on an increasing number: read again the last N values
             * @default 0
             */
            lookback_values: number;
            /**
             * Param
             * @description Query parameter, e.g. since
             */
            param: string;
        };
        /** ApiKey */
        ApiKey: {
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /** Id */
            id: string;
            /** Last Used At */
            last_used_at?: string | null;
            /** Name */
            name: string;
            /**
             * Prefix
             * @description Shown to recognize the key; the secret is never stored
             */
            prefix: string;
            /** Revoked At */
            revoked_at?: string | null;
            /** User Id */
            user_id: string;
        };
        /** ApiKeyCreate */
        ApiKeyCreate: {
            /** Name */
            name: string;
        };
        /** ApiPreview */
        ApiPreview: {
            /** Duration Ms */
            duration_ms: number;
            /** Endpoint */
            endpoint: string;
            /** Has Next Page */
            has_next_page: boolean;
            /** Record Count */
            record_count: number;
            /** Records Path */
            records_path: string | null;
            /** Records Path Detected */
            records_path_detected: boolean;
            /** Relations */
            relations: components["schemas"]["ProposedRelation"][];
            /** Status Code */
            status_code: number;
            /** Tables */
            tables: components["schemas"]["PreviewTable"][];
            /** Url */
            url: string;
        };
        /**
         * ApiPreviewRequest
         * @description A configuration, saved or not, and the endpoint to try.
         */
        ApiPreviewRequest: {
            /**
             * Connection Id
             * @description Use the saved secrets of this connection when not given
             */
            connection_id?: string | null;
            /**
             * Endpoint
             * @description Name; the first endpoint if empty
             */
            endpoint?: string | null;
            /** Params */
            params: {
                [key: string]: unknown;
            };
            /** Secrets */
            secrets?: {
                [key: string]: string;
            };
        };
        /**
         * Architecture
         * @enum {string}
         */
        Architecture: "medallion";
        /** Attribute */
        Attribute: {
            /**
             * Column
             * @description Column of the dimension table (or of the fact)
             */
            column: string;
            /**
             * Data Type
             * @default text
             * @enum {string}
             */
            data_type: "text" | "number" | "date" | "boolean";
            /**
             * Description
             * @default
             */
            description: string;
            /**
             * Facts
             * @description Degenerate attribute shared by several facts: the facts holding the column (empty: every fact of the dimension)
             */
            facts?: string[];
            /**
             * Fallback
             * @description Attribute of the same dimension read when this one is empty (the original category when its translation is missing)
             */
            fallback?: string | null;
            /**
             * Filterable
             * @description Values can be resolved locally to filter on them
             * @default false
             */
            filterable: boolean;
            /**
             * Hidden
             * @default false
             */
            hidden: boolean;
            /** Label */
            label: string;
            /** Name */
            name: string;
            /** @description Personal data: never shown in clear */
            pii?: components["schemas"]["PiiType"] | null;
            /** Synonyms */
            synonyms?: string[];
            /**
             * Value Labels
             * @description Readable label of coded values (credit_card → Carte de crédit), shown in charts, tables and exports; filters still read the stored value
             */
            value_labels?: {
                [key: string]: string;
            };
        };
        /** AuditEntry */
        AuditEntry: {
            /**
             * Action
             * @description What happened, e.g. source.upload, gold_plan.approve
             */
            action: string;
            /**
             * At
             * Format: date-time
             */
            at: string;
            /** Details */
            details?: {
                [key: string]: unknown;
            };
            /** Id */
            id: string;
            /** Object Id */
            object_id?: string | null;
            /** Object Type */
            object_type?: string | null;
            /** Project Id */
            project_id?: string | null;
            /** User Email */
            user_email?: string | null;
            /** User Id */
            user_id?: string | null;
        };
        /** AuditFacets */
        AuditFacets: {
            /** Actions */
            actions?: string[];
            /** Objects */
            objects?: string[];
            /** Users */
            users?: string[];
        };
        /** AuditPage */
        AuditPage: {
            /** @description Filter values over the whole log */
            facets: components["schemas"]["AuditFacets"];
            /** Items */
            items: components["schemas"]["AuditEntry"][];
            /** Limit */
            limit: number;
            /** Offset */
            offset: number;
            /**
             * Total
             * @description Items matching the request, all pages
             */
            total: number;
        };
        /**
         * AuthKind
         * @enum {string}
         */
        AuthKind: "none" | "api_key" | "bearer" | "basic" | "oauth2_client_credentials";
        /** Body_upload_source_projects__project_id__sources_post */
        Body_upload_source_projects__project_id__sources_post: {
            /** File */
            file: string;
        };
        /** Body_upload_version_sources__source_id__versions_post */
        Body_upload_version_sources__source_id__versions_post: {
            /** File */
            file: string;
        };
        /**
         * Bridge
         * @description How a fact reaches a dimension of another fact through a shared key: a review of
         *     an order reaches the products of the order through the order lines. Each row of the
         *     fact is matched once per distinct value read (never once per line of the other
         *     fact), so sums would count it several times: only non-additive questions use it.
         */
        Bridge: {
            /**
             * Fact
             * @description Fact holding the foreign key of the dimension
             */
            fact: string;
            /**
             * Fact Key
             * @description Foreign key column of the dimension in that fact
             */
            fact_key: string;
            /**
             * Key
             * @description Column shared by both facts (the header key)
             */
            key: string;
        };
        /** CandidateKey */
        CandidateKey: {
            /** Columns */
            columns: string[];
            /**
             * Kind
             * @enum {string}
             */
            kind: "simple" | "composite";
            /**
             * Uniqueness
             * @description Distinct combinations / distinct rows; below 1 for a near-unique key whose few conflicting rows will be quarantined
             * @default 1
             */
            uniqueness: number;
        };
        /** CastSpec */
        CastSpec: {
            /** Date Format */
            date_format?: string | null;
            /** Decimal Separator */
            decimal_separator?: ("," | ".") | null;
            /** False Values */
            false_values?: string[];
            /**
             * Leading Zeros
             * @description Integers written with padding zeros ("03" becomes 3)
             * @default false
             */
            leading_zeros: boolean;
            /** Null Values */
            null_values?: string[];
            /** True Values */
            true_values?: string[];
        };
        /** Clarification */
        Clarification: {
            /** Options */
            options: components["schemas"]["ClarificationOption"][];
            /** Question */
            question: string;
            /**
             * Term
             * @description The word of the request that is ambiguous or unknown
             */
            term: string;
        };
        /** ClarificationAnswer */
        ClarificationAnswer: {
            /**
             * Option
             * @description Index of the chosen option
             */
            option?: number | null;
            /**
             * Text
             * @description Free answer
             */
            text?: string | null;
        };
        /** ClarificationOption */
        ClarificationOption: {
            /**
             * Detail
             * @description Where it comes from, in small print: « Musée · axe d'analyse », « colonne annee »
             * @default
             */
            detail: string;
            /**
             * Label
             * @description What the user reads
             */
            label: string;
            /**
             * Ref
             * @description What the term means if chosen: metric:<name>, attribute:<dim>.<attr>, value:<dim>.<attr>=<value>, time:<date>, filled:<dim>.<attr> (the attribute is filled in), or ignore
             */
            ref: string;
        };
        /** ColumnPatch */
        ColumnPatch: {
            /** Date Format */
            date_format?: string | null;
            /** Decimal Separator */
            decimal_separator?: ("," | ".") | null;
            /**
             * Harmonize
             * @description Spellings replaced by the usual one; {} keeps them as written
             */
            harmonize?: {
                [key: string]: string;
            } | null;
            /** Included */
            included?: boolean | null;
            normalization?: components["schemas"]["Normalization"] | null;
            /** Null Values */
            null_values?: string[] | null;
            pii_treatment?: components["schemas"]["PiiTreatment"] | null;
            /**
             * Rules
             * @description Enable or disable validity rules
             */
            rules?: {
                [key: string]: boolean;
            } | null;
            /** Target Column */
            target_column?: string | null;
            target_type?: components["schemas"]["SilverType"] | null;
        };
        /** ColumnPlan */
        ColumnPlan: {
            /** Accepted Values */
            accepted_values?: string[] | null;
            cast?: components["schemas"]["CastSpec"];
            /**
             * Description
             * @default
             */
            description: string;
            /**
             * Explanation
             * @default
             */
            explanation: string;
            /** From Text */
            from_text: boolean;
            /**
             * Harmonize
             * @description Spellings of a label replaced by its usual one (« ILE DE FRANCE » → « Île-de-France »): variants found at profiling, a rule that can be refused
             */
            harmonize?: {
                [key: string]: string;
            };
            /**
             * Included
             * @default true
             */
            included: boolean;
            inferred_type: components["schemas"]["InferredType"];
            /** @default none */
            normalization: components["schemas"]["Normalization"];
            pii_level?: components["schemas"]["ConfidenceLevel"] | null;
            /** @default none */
            pii_treatment: components["schemas"]["PiiTreatment"];
            pii_type?: components["schemas"]["PiiType"] | null;
            /**
             * Present In Latest
             * @default true
             */
            present_in_latest: boolean;
            /** Rules */
            rules?: components["schemas"]["ValidityRule"][];
            /**
             * Sentinels
             * @description Placeholders found at profiling (inconnu, nc...), treated as empty while they are among the null values
             */
            sentinels?: string[];
            /** Source Column */
            source_column: string;
            /**
             * Source Type
             * @description Physical Bronze type
             */
            source_type: string;
            stats: components["schemas"]["ColumnStats"];
            /** Target Column */
            target_column: string;
            target_type: components["schemas"]["SilverType"];
        };
        /** ColumnProfile */
        ColumnProfile: {
            /** Distinct Count */
            distinct_count: number;
            inferred: components["schemas"]["TypeInference"];
            /** Is Constant */
            is_constant: boolean;
            /** Is Unique */
            is_unique: boolean;
            /** Max */
            max?: number | string | null;
            /** Max Length */
            max_length?: number | null;
            /** Mean */
            mean?: number | null;
            /** Min */
            min?: number | string | null;
            /** Min Length */
            min_length?: number | null;
            /** Name */
            name: string;
            /** Null Count */
            null_count: number;
            /** Null Pct */
            null_pct: number;
            /** Physical Type */
            physical_type: string;
            pii?: components["schemas"]["PiiDetection"] | null;
            /** Stddev */
            stddev?: number | null;
            /** Top Values */
            top_values?: components["schemas"]["TopValue"][];
            /**
             * Uniqueness
             * @description distinct values / non-null values
             */
            uniqueness: number;
        };
        /** ColumnSamples */
        ColumnSamples: {
            /** Column */
            column: string;
            /**
             * Personal
             * @default false
             */
            personal: boolean;
            /** Target Column */
            target_column: string;
            /** @default none */
            treatment: components["schemas"]["PiiTreatment"];
            /** Values */
            values: components["schemas"]["SampleValue"][];
        };
        /** ColumnSchema */
        ColumnSchema: {
            /** Name */
            name: string;
            /**
             * Technical
             * @default false
             */
            technical: boolean;
            /** Type */
            type: string;
        };
        /**
         * ColumnStats
         * @description Profiling figures the explanations and tests are derived from.
         */
        ColumnStats: {
            /** Distinct Count */
            distinct_count: number;
            /**
             * Invalid Count
             * @description Non-null values not matching the type; None when the type was overridden
             */
            invalid_count?: number | null;
            /** Match Ratio */
            match_ratio: number;
            /** Null Count */
            null_count: number;
            /** Null Pct */
            null_pct: number;
            /** Row Count */
            row_count: number;
        };
        /**
         * Composition
         * @description A « total » column next to the columns it adds up (total = payant + gratuit): how
         *     often, and by how much, the source disagrees with itself.
         */
        Composition: {
            /**
             * By Period
             * @description Gap by value of a period column (« 2014 »: 9250)
             */
            by_period?: {
                [key: string]: number;
            };
            /**
             * Gap
             * @description Sum of total minus sum of the parts, over those rows
             */
            gap: number;
            /**
             * Mismatched Rows
             * @description Rows where the total differs from the sum
             */
            mismatched_rows: number;
            /**
             * Parts
             * @description Source columns it is the sum of
             */
            parts: string[];
            /** Period Column */
            period_column?: string | null;
            /**
             * Rows
             * @description Rows where total and parts are all filled
             */
            rows: number;
            /**
             * Total
             * @description Source column holding the total
             */
            total: string;
        };
        /**
         * ConfidenceLevel
         * @enum {string}
         */
        ConfidenceLevel: "high" | "medium" | "low";
        /** ConnectionCreate */
        ConnectionCreate: {
            /** Name */
            name: string;
            /** Params */
            params: {
                [key: string]: unknown;
            };
            /**
             * Secrets
             * @description password, api_key, token or client_secret
             */
            secrets?: {
                [key: string]: string;
            };
            type: components["schemas"]["ConnectionType"];
        };
        /** ConnectionSourceView */
        ConnectionSourceView: {
            /** Cursor Column */
            cursor_column?: string | null;
            /** Last Loaded At */
            last_loaded_at?: string | null;
            /** Last Rows */
            last_rows?: number | null;
            /**
             * Loaded
             * @description False until the first load creates the source
             */
            loaded: boolean;
            mode: components["schemas"]["LoadMode"];
            /** Object */
            object: string;
            /** Source Id */
            source_id: string;
            /** Source Name */
            source_name: string;
        };
        /** ConnectionTest */
        ConnectionTest: {
            /** Duration Ms */
            duration_ms: number;
            /** Message */
            message: string;
            /** Ok */
            ok: boolean;
            /**
             * Read Only
             * @description The account cannot write (databases), when it can be told
             */
            read_only?: boolean | null;
            /** Server Version */
            server_version?: string | null;
            /**
             * Tested At
             * Format: date-time
             */
            tested_at: string;
        };
        /**
         * ConnectionType
         * @enum {string}
         */
        ConnectionType: "postgres" | "mysql" | "sqlserver" | "rest_api";
        /**
         * ConnectionUpdate
         * @description Changes to a connection; secrets left out stay as they are, empty ones are removed.
         */
        ConnectionUpdate: {
            /** Name */
            name?: string | null;
            /** Params */
            params?: {
                [key: string]: unknown;
            } | null;
            /** Secrets */
            secrets?: {
                [key: string]: string;
            };
        };
        /** ConnectionView */
        ConnectionView: {
            /** @description Load queued or running */
            active_run?: components["schemas"]["Job"] | null;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /** Created By */
            created_by?: string | null;
            /** Id */
            id: string;
            /**
             * Last Loaded At
             * @description Latest load of its sources
             */
            last_loaded_at?: string | null;
            last_test?: components["schemas"]["ConnectionTest"] | null;
            /** Name */
            name: string;
            /** Params */
            params: components["schemas"]["DatabaseParams"] | components["schemas"]["RestApiParams"];
            /** Project Id */
            project_id: string;
            schedule?: components["schemas"]["Schedule"] | null;
            /**
             * Secrets Set
             * @description Secret fields with a value (values are never returned)
             */
            secrets_set?: string[];
            /** Sources */
            sources?: components["schemas"]["ConnectionSourceView"][];
            type: components["schemas"]["ConnectionType"];
            /**
             * Updated At
             * Format: date-time
             */
            updated_at: string;
        };
        /**
         * ConnectorSettings
         * @description Private or local addresses REST API connections may reach (SSRF protection).
         */
        ConnectorSettings: {
            /**
             * Allowed Hosts
             * @description Saved from the interface
             */
            allowed_hosts: string[];
            /** Editable */
            editable: boolean;
            /**
             * Environment Hosts
             * @description FORJA_CONNECTOR_ALLOWED_HOSTS
             */
            environment_hosts: string[];
        };
        /** ConnectorSettingsUpdate */
        ConnectorSettingsUpdate: {
            /** Allowed Hosts */
            allowed_hosts: string[];
        };
        /** Control */
        Control: {
            /** Code */
            code: string;
            /** Details */
            details?: {
                [key: string]: unknown;
            };
            /** Message */
            message: string;
            /**
             * Status
             * @enum {string}
             */
            status: "ok" | "info" | "warning" | "error";
        };
        /** CreatedApiKey */
        CreatedApiKey: {
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /** Id */
            id: string;
            /**
             * Key
             * @description The full key, shown once
             */
            key: string;
            /** Last Used At */
            last_used_at?: string | null;
            /** Name */
            name: string;
            /**
             * Prefix
             * @description Shown to recognize the key; the secret is never stored
             */
            prefix: string;
            /** Revoked At */
            revoked_at?: string | null;
            /** User Id */
            user_id: string;
        };
        /** CursorCandidate */
        CursorCandidate: {
            /** Column */
            column: string;
            /**
             * Kind
             * @enum {string}
             */
            kind: "timestamp" | "increasing_id";
            /** Reason */
            reason: string;
        };
        /** DatabaseColumn */
        DatabaseColumn: {
            /**
             * Forja Type
             * @description Type of the Bronze column
             */
            forja_type: string;
            /** Name */
            name: string;
            /**
             * Nullable
             * @default true
             */
            nullable: boolean;
            /**
             * Type
             * @description Type in the database
             */
            type: string;
        };
        /** DatabaseExploration */
        DatabaseExploration: {
            /** Connection Id */
            connection_id: string;
            /** Schemas */
            schemas: string[];
            /** Tables */
            tables: components["schemas"]["DatabaseTable"][];
            /**
             * Truncated
             * @default false
             */
            truncated: boolean;
        };
        /** DatabaseParams */
        DatabaseParams: {
            /** Database */
            database: string;
            /** Host */
            host: string;
            /** Port */
            port?: number | null;
            /**
             * Ssl
             * @default prefer
             * @enum {string}
             */
            ssl: "disable" | "prefer" | "require";
            /** Username */
            username: string;
        };
        /** DatabaseTable */
        DatabaseTable: {
            /** Columns */
            columns: components["schemas"]["DatabaseColumn"][];
            /** Cursor Candidates */
            cursor_candidates?: components["schemas"]["CursorCandidate"][];
            /** Estimated Rows */
            estimated_rows?: number | null;
            /**
             * Kind
             * @enum {string}
             */
            kind: "table" | "view";
            /** Name */
            name: string;
            /** Primary Key */
            primary_key?: string[];
            /** Schema Name */
            schema_name: string;
            /**
             * Source Id
             * @description Already imported as this source
             */
            source_id?: string | null;
            /** Suggested Cursor */
            suggested_cursor?: string | null;
        };
        /** DateDimension */
        DateDimension: {
            /**
             * Enabled
             * @default true
             */
            enabled: boolean;
            /**
             * Explanation
             * @default
             */
            explanation: string;
        };
        /** DateKey */
        DateKey: {
            /** Column */
            column: string;
            /**
             * Explanation
             * @default
             */
            explanation: string;
            /**
             * Grain
             * @description day: a date or timestamp column; year, quarter, month: an integer column (2023, 20231, 202301) linked to the first day of its period
             * @default day
             * @enum {string}
             */
            grain: "day" | "month" | "quarter" | "year";
            /**
             * Name
             * @description Column of the fact holding the dim_date key (YYYYMMDD)
             */
            name: string;
            /**
             * Role
             * @description Business name of this date for the fact, in French (« fréquentation », « appellation »)
             * @default
             */
            role: string;
            /** Source */
            source: string;
        };
        /** DbtTestResult */
        DbtTestResult: {
            /**
             * Failures
             * @default 0
             */
            failures: number;
            /** Message */
            message?: string | null;
            /** Model */
            model?: string | null;
            /** Name */
            name: string;
            /**
             * Status
             * @enum {string}
             */
            status: "pass" | "fail" | "warn" | "error" | "skipped";
            /** Unique Id */
            unique_id: string;
        };
        /** DbtTestSummary */
        DbtTestSummary: {
            /**
             * Errored
             * @default 0
             */
            errored: number;
            /**
             * Failed
             * @default 0
             */
            failed: number;
            /**
             * Passed
             * @default 0
             */
            passed: number;
            /** Results */
            results?: components["schemas"]["DbtTestResult"][];
            /**
             * Skipped
             * @default 0
             */
            skipped: number;
            /**
             * Warned
             * @default 0
             */
            warned: number;
        };
        /** DeduplicationPlan */
        DeduplicationPlan: {
            /**
             * Duplicate Rows
             * @default 0
             */
            duplicate_rows: number;
            /**
             * Enabled
             * @default true
             */
            enabled: boolean;
            /**
             * Explanation
             * @default
             */
            explanation: string;
        };
        /** DegenerateDimension */
        DegenerateDimension: {
            /** Column */
            column: string;
            /** Name */
            name: string;
            /** Source */
            source: string;
        };
        /** Dimension */
        Dimension: {
            /** Attributes */
            attributes?: components["schemas"]["DimensionAttribute"][];
            /**
             * Explanation
             * @default
             */
            explanation: string;
            /**
             * Extracted
             * @description Entity taken out of a denormalized source (its attributes repeated on every row): one row per natural key, the latest row giving the attributes; the natural key is then a part of the source key, not the whole of it
             * @default false
             */
            extracted: boolean;
            /**
             * Latest By
             * @description Extracted dimension: column ordering the rows of a key, the latest wins
             */
            latest_by?: string | null;
            /**
             * Lookups
             * @description Reference tables merged into the dimension (no dimension of their own)
             */
            lookups?: components["schemas"]["DimensionLookup"][];
            /**
             * Name
             * @description dim_<entity>
             */
            name: string;
            /**
             * Natural Key
             * @description Silver key column(s)
             */
            natural_key: string[];
            /** @default scd1 */
            scd: components["schemas"]["ScdType"];
            /**
             * Source
             * @description Silver source name
             */
            source: string;
            /**
             * Surrogate Key
             * @description Deterministic hash of the natural key
             */
            surrogate_key: string;
        };
        /** DimensionAttribute */
        DimensionAttribute: {
            /**
             * Column
             * @description Silver column of the dimension source
             */
            column: string;
            /**
             * Description
             * @default
             */
            description: string;
            /**
             * Name
             * @description Column name in the dimension
             */
            name: string;
            /** @description Export treatment; defaults to the Silver plan's */
            pii_treatment?: components["schemas"]["PiiTreatment"] | null;
        };
        /**
         * DimensionLink
         * @description Another fact using the same dimension (a conformed dimension).
         */
        DimensionLink: {
            bridge?: components["schemas"]["Bridge"] | null;
            /** Fact */
            fact: string;
            /** Fact Key */
            fact_key?: string | null;
            /**
             * Primary
             * @default false
             */
            primary: boolean;
        };
        /**
         * DimensionLookup
         * @description A reference table merged into a dimension (a translation of category names): its
         *     attributes become attributes of the dimension, read along a many-to-one relation.
         */
        DimensionLookup: {
            /** Attributes */
            attributes?: components["schemas"]["DimensionAttribute"][];
            /**
             * From Column
             * @description Column of the dimension source holding the code
             */
            from_column: string;
            /**
             * Source
             * @description Silver source of the reference table
             */
            source: string;
            /**
             * To Column
             * @description Key of the reference table
             */
            to_column: string;
        };
        /** DuplicateStats */
        DuplicateStats: {
            /**
             * Duplicate Groups
             * @description Distinct rows appearing more than once
             */
            duplicate_groups: number;
            /** Duplicate Pct */
            duplicate_pct: number;
            /**
             * Duplicate Rows
             * @description Rows that are exact copies of a previous row
             */
            duplicate_rows: number;
        };
        /** Endpoint */
        Endpoint: {
            incremental?: components["schemas"]["ApiIncremental"] | null;
            /** Name */
            name: string;
            /** Params */
            params?: {
                [key: string]: string;
            };
            /**
             * Path
             * @description Relative to the base URL
             */
            path: string;
            /**
             * Primary Key
             * @description Record field identifying a record (id...)
             */
            primary_key?: string | null;
            /**
             * Records Path
             * @description Where the records are, a.b; detected if empty
             */
            records_path?: string | null;
        };
        /** EndpointSelection */
        EndpointSelection: {
            /** Endpoint */
            endpoint: string;
            /**
             * Include Children
             * @description Nested lists as child tables
             * @default true
             */
            include_children: boolean;
        };
        /**
         * EntityAttributes
         * @description Columns that repeat the same value for each value of a key: the attributes of an
         *     entity stored on every row of a denormalized file (a museum's city on each year).
         */
        EntityAttributes: {
            /**
             * Attributes
             * @description Columns with one value per key, in source order
             */
            attributes: string[];
            /**
             * Conflicts
             * @description Keys holding more than one value, by attribute (a few are tolerated)
             */
            conflicts?: {
                [key: string]: number;
            };
            /**
             * Entities
             * @description Distinct values of the key
             */
            entities: number;
            /**
             * Key
             * @description Source column identifying the entity
             */
            key: string;
        };
        /** ExportedFile */
        ExportedFile: {
            format: components["schemas"]["ExportFormat"];
            /** Path */
            path: string;
            /** Rows */
            rows: number;
            /** Table */
            table: string;
        };
        /**
         * ExportFormat
         * @enum {string}
         */
        ExportFormat: "parquet" | "csv";
        /** Fact */
        Fact: {
            /** Date Keys */
            date_keys?: components["schemas"]["DateKey"][];
            /** Degenerate Dimensions */
            degenerate_dimensions?: components["schemas"]["DegenerateDimension"][];
            /**
             * Explanation
             * @default
             */
            explanation: string;
            /** Foreign Keys */
            foreign_keys?: components["schemas"]["ForeignKey"][];
            /**
             * Grain
             * @description Columns of the source, one row each
             */
            grain: string[];
            /**
             * Grain Description
             * @default
             */
            grain_description: string;
            /** Joins */
            joins?: components["schemas"]["FactJoin"][];
            /** Measures */
            measures?: components["schemas"]["Measure"][];
            /**
             * Name
             * @description fct_<process>
             */
            name: string;
            /**
             * Primary Date
             * @description Name of the main date key: the one a period (« en 2023 ») filters on, the most filled and the closest to the grain
             */
            primary_date?: string | null;
            /**
             * Source
             * @description Silver source at the grain of the fact
             */
            source: string;
        };
        /**
         * FactJoin
         * @description A table joined to the fact base along a many-to-one relation (no fan-out).
         */
        FactJoin: {
            /**
             * Explanation
             * @default
             */
            explanation: string;
            /** From Column */
            from_column: string;
            /**
             * From Source
             * @description Base or already joined source holding the key
             */
            from_source: string;
            /** Source */
            source: string;
            /**
             * To Column
             * @description Key of the joined source
             */
            to_column: string;
        };
        /**
         * FeedObject
         * @description What a source is extracted from: a table, an API endpoint or a nested list of it.
         */
        FeedObject: {
            /**
             * Child Path
             * @description Nested lists of the endpoint's records, outer first
             */
            child_path?: string[];
            /** Endpoint */
            endpoint?: string | null;
            /**
             * Schema Name
             * @description Database schema
             */
            schema_name?: string | null;
            /** Table */
            table?: string | null;
        };
        /**
         * FilterOperator
         * @enum {string}
         */
        FilterOperator: "eq" | "neq" | "in" | "not_in" | "gt" | "gte" | "lt" | "lte" | "contains" | "not_null";
        /** ForeignKey */
        ForeignKey: {
            /** Column */
            column: string;
            /** Dimension */
            dimension: string;
            /**
             * Explanation
             * @default
             */
            explanation: string;
            /**
             * Name
             * @description Column of the fact holding the dimension surrogate key
             */
            name: string;
            /**
             * Relation Id
             * @description Confirmed relation used
             */
            relation_id?: string | null;
            /**
             * Source
             * @description Base or joined source holding the natural key
             */
            source: string;
        };
        /** GoldPlan */
        GoldPlan: {
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            date_dimension?: components["schemas"]["DateDimension"];
            /** Dimensions */
            dimensions?: components["schemas"]["Dimension"][];
            /** Facts */
            facts?: components["schemas"]["Fact"][];
            /** Id */
            id: string;
            /** Issues */
            issues?: components["schemas"]["ValidationIssue"][];
            /**
             * Origin
             * @description heuristic, or llm:<provider>/<model>
             */
            origin: string;
            /** Project Id */
            project_id: string;
            status: components["schemas"]["PlanStatus"];
            /**
             * Summary
             * @default
             */
            summary: string;
            /**
             * Updated At
             * Format: date-time
             */
            updated_at: string;
            /** Version */
            version: number;
            /** Warnings */
            warnings?: string[];
        };
        /**
         * GoldPlanPatch
         * @description Replace whole sections, or apply targeted changes.
         */
        GoldPlanPatch: {
            /**
             * Add Measures
             * @description Measures to add, by fact name
             */
            add_measures?: {
                [key: string]: components["schemas"]["Measure"][];
            } | null;
            date_dimension?: components["schemas"]["DateDimension"] | null;
            /**
             * Dimension Scd
             * @description Historization by dimension name
             */
            dimension_scd?: {
                [key: string]: components["schemas"]["ScdType"];
            } | null;
            /** Dimensions */
            dimensions?: components["schemas"]["Dimension"][] | null;
            /** Facts */
            facts?: components["schemas"]["Fact"][] | null;
            /**
             * Remove Measures
             * @description Measure names to remove, by fact name
             */
            remove_measures?: {
                [key: string]: string[];
            } | null;
        };
        /** GraphEdge */
        GraphEdge: {
            /**
             * Confidence
             * @description Relations : confiance de la détection (0,94)
             */
            confidence: number | null;
            /** Id */
            id: string;
            /** Source */
            source: string;
            /**
             * State
             * @enum {string}
             */
            state: "applied" | "proposed" | "error" | "running";
            /** Target */
            target: string;
            /**
             * Type
             * @description lineage (la cible est construite depuis la source), relation (clé étrangère d'un fait vers une dimension), publication (vers une destination)
             * @enum {string}
             */
            type: "lineage" | "relation" | "publication";
        };
        /** GraphNode */
        GraphNode: {
            /**
             * Connection Id
             * @description Sources chargées depuis une connexion : son id
             */
            connection_id: string | null;
            counts: components["schemas"]["NodeCounts"];
            /**
             * Highlights
             * @description Colonnes clés, mesures ou règles montrées au zoom rapproché
             */
            highlights: string[];
            /**
             * Id
             * @description Identifiant stable, lisible dans l'URL : src_clients, stg_clients, dim_client, fct_ventes, dim_date, mart_<id>, dest_serving, dest_exports
             */
            id: string;
            /**
             * Label
             * @description Libellé complet en français : « Nettoyage de clients »
             */
            label: string;
            /**
             * Lane
             * @description Compartiment du canvas
             * @enum {string}
             */
            lane: "sources" | "cleaning" | "star_schema" | "serving";
            /**
             * Message
             * @description Raison d'une erreur ou d'une revue
             */
            message: string | null;
            /**
             * Name
             * @description Nom affiché sur le nœud : clients.csv, clients, dim_client
             */
            name: string;
            /**
             * Origin
             * @description Sources : un fichier, une base de données ou une API
             */
            origin: ("file" | "database" | "api") | null;
            /**
             * Pii Columns
             * @description Ces colonnes, pseudonymisées dans la base de diffusion et les exports
             */
            pii_columns: string[];
            /**
             * Pii Count
             * @description Colonnes de données personnelles
             * @default 0
             */
            pii_count: number;
            /**
             * Quality Score
             * @description Sources : score 0-100
             */
            quality_score: number | null;
            /**
             * Ref
             * @description Objet de l'API derrière le nœud : id de source (source, silver), de table (Gold publiée) ou de demande de data mart
             */
            ref: string | null;
            /**
             * Review Count
             * @description Éléments à revoir
             * @default 0
             */
            review_count: number;
            run: components["schemas"]["NodeRun"] | null;
            /**
             * State
             * @enum {string}
             */
            state: "applied" | "review" | "error" | "running" | "pending" | "proposed" | "rejected";
            /**
             * Type
             * @enum {string}
             */
            type: "source" | "silver" | "dimension" | "fact" | "date_dimension" | "mart" | "destination";
        };
        /** HealthResponse */
        HealthResponse: {
            /**
             * Auth Mode
             * @description local (single administrator) or multi (invitations); lets the sign-in screen adapt before anyone is authenticated
             */
            auth_mode: string;
            /**
             * Max Upload Mb
             * @description Largest file accepted by an upload, in MB
             */
            max_upload_mb: number;
            /** Status */
            status: string;
            /**
             * Upload Chunk Mb
             * @description Chunk size of resumable uploads; larger files are sent in chunks
             */
            upload_chunk_mb: number;
            /** Version */
            version: string;
        };
        /** Hierarchy */
        Hierarchy: {
            /** Label */
            label: string;
            /**
             * Levels
             * @description Attribute names, from the coarsest to the finest
             */
            levels: string[];
            /** Name */
            name: string;
        };
        /** HTTPValidationError */
        HTTPValidationError: {
            /** Detail */
            detail?: components["schemas"]["ValidationError"][];
        };
        /**
         * ImportRequest
         * @description Tables or endpoints to load into sources; the first load starts right away.
         */
        ImportRequest: {
            /** Endpoints */
            endpoints?: components["schemas"]["EndpointSelection"][];
            /**
             * Load Now
             * @default true
             */
            load_now: boolean;
            /** Tables */
            tables?: components["schemas"]["TableSelection"][];
        };
        /** ImportResponse */
        ImportResponse: {
            /** Feeds */
            feeds: components["schemas"]["SourceFeed"][];
            /** @description The first load, if started */
            run?: components["schemas"]["Job"] | null;
        };
        /**
         * InferredType
         * @enum {string}
         */
        InferredType: "integer" | "decimal" | "boolean" | "date" | "datetime" | "string" | "other" | "empty";
        /**
         * IngestMode
         * @description How an upload relates to existing sources.
         * @enum {string}
         */
        IngestMode: "auto" | "new_source" | "new_version";
        /**
         * Insight
         * @description The answer in the conversation: a sentence and the data of its visual.
         */
        Insight: {
            /**
             * Alt
             * @description Text alternative of the visual
             */
            alt: string;
            /**
             * Axis
             * @description Column of the axis shown, if any
             */
            axis?: string | null;
            /** Axis Label */
            axis_label?: string | null;
            /**
             * Details
             * @description Further facts, one per line, shown on demand
             */
            details?: string[];
            /**
             * Format
             * @default decimal
             */
            format: string;
            /**
             * Metric
             * @description Column of the metric shown
             */
            metric: string;
            /** Metric Label */
            metric_label: string;
            /**
             * Others
             * @description Members grouped in the « Autres » bar
             * @default 0
             */
            others: number;
            /**
             * Points
             * @description Chart data: bars sorted (the first ones and « Autres » beyond MAX_BARS members), line in time order
             */
            points?: components["schemas"]["InsightPoint"][];
            /**
             * Ranking
             * @description Bars grouped under « Autres »: every member, sorted, for the table
             */
            ranking?: components["schemas"]["InsightPoint"][];
            /**
             * Sentence
             * @description Computed from the result, in French: at most three short sentences, one idea each, each starting with a capital
             */
            sentence: string;
            /**
             * Series
             * @description Line: one series per metric, in time order
             */
            series?: components["schemas"]["InsightSeries"][];
            /**
             * Total
             * @description Total of an additive metric
             */
            total?: number | null;
            /** Unit */
            unit?: string | null;
            /**
             * Visual
             * @enum {string}
             */
            visual: "kpi" | "line" | "bars" | "table";
        };
        /** InsightPoint */
        InsightPoint: {
            /** Label */
            label: string;
            /** Value */
            value: number | null;
        };
        /**
         * InsightSeries
         * @description One metric of a line: several metrics asked are all drawn, with a legend.
         */
        InsightSeries: {
            /**
             * Format
             * @default decimal
             */
            format: string;
            /** Label */
            label: string;
            /**
             * Metric
             * @description Column of the metric
             */
            metric: string;
            /** Points */
            points?: components["schemas"]["InsightPoint"][];
            /** Unit */
            unit?: string | null;
        };
        /** Invitation */
        Invitation: {
            /** Accepted At */
            accepted_at?: string | null;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /** Email */
            email: string;
            /**
             * Expires At
             * Format: date-time
             */
            expires_at: string;
            /** Id */
            id: string;
            /** Invited By */
            invited_by: string;
            /** Project Id */
            project_id: string;
            /** Revoked At */
            revoked_at?: string | null;
            role: components["schemas"]["Role"];
            /**
             * Token
             * @description Registration token, shown once
             */
            token?: string | null;
        };
        /** InvitationCreate */
        InvitationCreate: {
            /** Email */
            email: string;
            role: components["schemas"]["Role"];
        };
        /** InvitationLookup */
        InvitationLookup: {
            /** Token */
            token: string;
        };
        /**
         * InvitationStatus
         * @description What a registration link leads to, before the account is created.
         */
        InvitationStatus: {
            /** Email */
            email?: string | null;
            /** Expires At */
            expires_at?: string | null;
            /** Project Name */
            project_name?: string | null;
            role?: components["schemas"]["Role"] | null;
            /**
             * Status
             * @enum {string}
             */
            status: "valid" | "expired" | "revoked" | "used" | "unknown";
        };
        /** Job */
        Job: {
            /**
             * Attempts
             * @description Executions started (resumed LLM jobs: > 1)
             * @default 0
             */
            attempts: number;
            /**
             * Cancel Requested
             * @default false
             */
            cancel_requested: boolean;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /**
             * Created By
             * @description User who queued the job
             */
            created_by?: string | null;
            /** Error */
            error?: string | null;
            /** Finished At */
            finished_at?: string | null;
            /** Id */
            id: string;
            metrics?: components["schemas"]["RunMetrics"] | null;
            params: components["schemas"]["RunRequest"];
            progress?: components["schemas"]["JobProgress"] | null;
            /** Project Id */
            project_id: string;
            /**
             * Result
             * @description Outcome of LLM jobs (Gold plan version, mart request...)
             */
            result?: {
                [key: string]: unknown;
            } | null;
            /** Started At */
            started_at?: string | null;
            status: components["schemas"]["JobStatus"];
            type: components["schemas"]["JobType"];
        };
        /** JobProgress */
        JobProgress: {
            /**
             * Done
             * @description Items finished successfully
             */
            done?: string[];
            /**
             * Failed
             * @description Items that failed
             */
            failed?: string[];
            /**
             * Message
             * @default
             */
            message: string;
            /**
             * Percent
             * @default 0
             */
            percent: number;
            /**
             * Running
             * @description Items being processed: dbt models (stg_clients, dim_client...), or source ids while profiling
             */
            running?: string[];
            /** Step */
            step: string;
            /** Updated At */
            updated_at?: string | null;
        };
        /**
         * JobStatus
         * @enum {string}
         */
        JobStatus: "queued" | "running" | "succeeded" | "failed" | "cancelled";
        /**
         * JobType
         * @enum {string}
         */
        JobType: "profile" | "build_silver" | "build_gold" | "export" | "gold_proposal" | "mart_request" | "publish_mart" | "build_all" | "load" | "ingest";
        /**
         * KeyConflicts
         * @description Distinct rows sharing a key value, measured before any rule is approved.
         *
         *     Near-identical rows only differ by blanks (or placeholders): the most complete one
         *     holds everything the others say. Divergent rows disagree on a filled value: a person
         *     decides which one to keep.
         */
        KeyConflicts: {
            /**
             * By Period
             * @description Keys in conflict by value of the period column of the key, if any (« 2021 »: 2)
             */
            by_period?: {
                [key: string]: number;
            };
            /** Columns */
            columns: string[];
            /**
             * Divergent Keys
             * @default 0
             */
            divergent_keys: number;
            /**
             * Divergent Rows
             * @default 0
             */
            divergent_rows: number;
            /**
             * Keys
             * @description Key values held by more than one distinct row
             */
            keys: number;
            /**
             * Near Identical Keys
             * @default 0
             */
            near_identical_keys: number;
            /**
             * Near Identical Rows
             * @default 0
             */
            near_identical_rows: number;
            /**
             * Rows
             * @description Rows holding those key values
             */
            rows: number;
        };
        /**
         * KeyResolution
         * @description What becomes of rows of one batch sharing a key value and disagreeing on a filled
         *     value. Rows that only differ by blanks always keep the most complete one.
         * @enum {string}
         */
        KeyResolution: "quarantine" | "most_complete" | "last";
        /** LaneSummary */
        LaneSummary: {
            /**
             * Lane
             * @enum {string}
             */
            lane: "sources" | "cleaning" | "star_schema" | "serving";
            /**
             * States
             * @description Nœuds par état, sans les états à zéro
             */
            states: {
                [key: string]: number;
            };
            /** Total */
            total: number;
        };
        /**
         * LLMCheck
         * @description Outcome of the last connection test.
         */
        LLMCheck: {
            /**
             * Checked At
             * Format: date-time
             */
            checked_at: string;
            /** Duration Ms */
            duration_ms: number;
            /** Message */
            message: string;
            /** Model */
            model: string | null;
            /** Ok */
            ok: boolean;
            /** Provider */
            provider: string;
        };
        /** LLMConfigUpdate */
        LLMConfigUpdate: {
            /**
             * Api Key
             * @description Anthropic or OpenAI key; stored outside the repository
             */
            api_key?: string | null;
            /**
             * Model
             * @description Empty: the provider's default model
             */
            model?: string | null;
            /** Ollama Base Url */
            ollama_base_url?: string | null;
            /**
             * Provider
             * @enum {string}
             */
            provider: "ollama" | "anthropic" | "openai" | "none";
        };
        /**
         * LLMConfigView
         * @description The provider in use. API keys are never returned, only whether one is set.
         */
        LLMConfigView: {
            /** Default Model */
            default_model: string | null;
            /**
             * Editable
             * @description The caller may change it (instance administrator)
             */
            editable: boolean;
            keys: components["schemas"]["LLMKeys"];
            last_check?: components["schemas"]["LLMCheck"] | null;
            /**
             * Model
             * @description Model in use; the provider's default if not chosen
             */
            model: string | null;
            /** Ollama Base Url */
            ollama_base_url: string;
            /**
             * Provider
             * @enum {string}
             */
            provider: "ollama" | "anthropic" | "openai" | "none";
            /**
             * Source
             * @description environment, or saved (chosen from the interface)
             */
            source: string;
        };
        /**
         * LLMEstimate
         * @description What « Améliorer avec l'IA » would cost, said before it is launched.
         */
        LLMEstimate: {
            /** Available */
            available: boolean;
            /**
             * Context Tokens
             * @description Tokens sent (compact context)
             * @default 0
             */
            context_tokens: number;
            /**
             * Estimated Seconds
             * @description (context + expected answer) / throughput; None unmeasured
             */
            estimated_seconds?: number | null;
            /**
             * Full Context Tokens
             * @description Tokens of the full context
             * @default 0
             */
            full_context_tokens: number;
            /**
             * Measured Calls
             * @default 0
             */
            measured_calls: number;
            /** Origin */
            origin?: string | null;
            /**
             * Tokens Per Second
             * @description Throughput measured on this model's previous calls
             */
            tokens_per_second?: number | null;
        };
        /** LLMKeys */
        LLMKeys: {
            /** Anthropic */
            anthropic: boolean;
            /** Openai */
            openai: boolean;
        };
        /** LLMTrace */
        LLMTrace: {
            /**
             * Cached
             * @default false
             */
            cached: boolean;
            /**
             * Duration Ms
             * @default 0
             */
            duration_ms: number;
            /**
             * Input Tokens
             * @default 0
             */
            input_tokens: number;
            /**
             * Output Tokens
             * @default 0
             */
            output_tokens: number;
        };
        /**
         * LLMUsage
         * @description One language model call made by a job (the journal holds the same, by call).
         */
        LLMUsage: {
            /**
             * Attempts
             * @default 0
             */
            attempts: number;
            /**
             * Cached
             * @default false
             */
            cached: boolean;
            /**
             * Duration Ms
             * @default 0
             */
            duration_ms: number;
            /**
             * Input Tokens
             * @default 0
             */
            input_tokens: number;
            /** Model */
            model: string;
            /**
             * Output Tokens
             * @default 0
             */
            output_tokens: number;
            /** Provider */
            provider: string;
            /** Purpose */
            purpose: string;
            /** Status */
            status: string;
        };
        /**
         * LoadMetrics
         * @description One source loaded from a connection, or from an uploaded file.
         */
        LoadMetrics: {
            /**
             * Batches
             * @default 0
             */
            batches: number;
            /**
             * Blocking Drift
             * @description Columns of the approved plan changed: Silver not rebuilt
             * @default false
             */
            blocking_drift: boolean;
            /** Cursor Value */
            cursor_value?: string | null;
            /**
             * Duration Seconds
             * @default 0
             */
            duration_seconds: number;
            /**
             * Mode
             * @default full
             */
            mode: string;
            /** Object */
            object: string;
            /**
             * Rows
             * @default 0
             */
            rows: number;
            /**
             * Skipped
             * @description Why no version was created
             */
            skipped?: string | null;
            /** Source Id */
            source_id?: string | null;
            /** Source Name */
            source_name: string;
            /**
             * Version
             * @description Version created; None if skipped
             */
            version?: number | null;
        };
        /**
         * LoadMode
         * @enum {string}
         */
        LoadMode: "full" | "incremental";
        /** LoadRequest */
        LoadRequest: {
            /**
             * Chain
             * @description Then rebuild Silver, Gold, the published data marts and serving with the approved plans, as a scheduled load does
             * @default false
             */
            chain: boolean;
            /**
             * Source Ids
             * @description Sources to load; every source of the connection by default
             */
            source_ids?: string[] | null;
        };
        /** LoginRequest */
        LoginRequest: {
            /** Email */
            email: string;
            /** Password */
            password: string;
        };
        /** MartColumn */
        MartColumn: {
            /** Additivity */
            additivity?: string | null;
            /**
             * Detail
             * @description Where it comes from (dimension, date), for tooltips
             * @default
             */
            detail: string;
            /**
             * Format
             * @description Metric: currency, integer, decimal or percent
             */
            format?: string | null;
            /**
             * Kind
             * @enum {string}
             */
            kind: "axis" | "metric";
            /**
             * Label
             * @description Business name, as read: « Région », « Fréquentation »
             */
            label: string;
            /** Name */
            name: string;
            /**
             * Pii
             * @description Personal data type, pseudonymized
             */
            pii?: string | null;
            /** Ref */
            ref: string;
            /**
             * Unit
             * @description Metric: unit of its values (EUR, entrées...), none for a number
             */
            unit?: string | null;
        };
        /** MartFilter */
        MartFilter: {
            /**
             * Field
             * @description dimension.attribute, or a metric name (filter on totals)
             */
            field: string;
            /** @default eq */
            operator: components["schemas"]["FilterOperator"];
            /** Value */
            value: string | number | boolean | (string | number | boolean)[];
        };
        /** MartIteration */
        MartIteration: {
            /**
             * Answer
             * @description A question about the data answered from the semantic layer and the sources (« ce cas parle de quoi ? »), without a data mart
             */
            answer?: string | null;
            clarification?: components["schemas"]["Clarification"] | null;
            /**
             * Context Tokens
             * @description Estimated tokens of the pre-selected semantic context
             */
            context_tokens?: number | null;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /**
             * Effective
             * @description Text actually interpreted
             * @default
             */
            effective: string;
            /** Error */
            error?: string | null;
            /** Instruction */
            instruction: string;
            /** Job Id */
            job_id?: string | null;
            /**
             * Kind
             * @enum {string}
             */
            kind: "question" | "refinement" | "answer" | "correction";
            llm?: components["schemas"]["LLMTrace"] | null;
            /**
             * Option Counts
             * @description What each option of the question covers
             */
            option_counts?: (components["schemas"]["OptionCount"] | null)[];
            path?: components["schemas"]["AgentPath"] | null;
            preview?: components["schemas"]["MartPreview"] | null;
            /** @description Correction of a term: the spec to preview as is */
            proposed?: components["schemas"]["MartSpec"] | null;
            /**
             * Refines
             * @description Applied to the previous spec
             * @default false
             */
            refines: boolean;
            /** Refusal */
            refusal?: string | null;
            /**
             * Selected
             * @description Semantic elements pre-selected for the request
             */
            selected?: string[];
            spec?: components["schemas"]["MartSpec"] | null;
            /** Sql */
            sql?: string | null;
            /**
             * Status
             * @default processing
             * @enum {string}
             */
            status: "processing" | "clarification" | "refused" | "previewed" | "answered" | "failed";
            /** Summary */
            summary?: string | null;
            /**
             * Summary Parts
             * @description The summary, with the terms the user can correct
             */
            summary_parts?: components["schemas"]["SummaryPart"][];
            /** Version */
            version: number;
        };
        /** MartPreview */
        MartPreview: {
            /** Columns */
            columns: components["schemas"]["MartColumn"][];
            /** Controls */
            controls?: components["schemas"]["Control"][];
            /** @description The answer shown in the conversation: a sentence computed from the result and the data of its visual (personal values pseudonymized) */
            insight?: components["schemas"]["Insight"] | null;
            /** Pseudonymized */
            pseudonymized?: string[];
            /** Row Count */
            row_count: number;
            /**
             * Rows
             * @description Sample, personal data pseudonymized
             */
            rows: {
                [key: string]: unknown;
            }[];
        };
        /** MartQuestion */
        MartQuestion: {
            /** Question */
            question: string;
        };
        /** MartRefinement */
        MartRefinement: {
            /** Instruction */
            instruction: string;
        };
        /** MartRejection */
        MartRejection: {
            /**
             * Reason
             * @default
             */
            reason: string;
        };
        /** MartRequest */
        MartRequest: {
            /** Approved At */
            approved_at?: string | null;
            /** Approved By */
            approved_by?: string | null;
            /** Approved By Email */
            approved_by_email?: string | null;
            /**
             * Bindings
             * @description Terms resolved by the user's answers
             */
            bindings?: {
                [key: string]: string;
            };
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /**
             * Destination
             * @description Where the analyst wants the mart: a BI tool or a file
             */
            destination?: ("powerbi" | "superset" | "csv" | "parquet") | null;
            /** Exports */
            exports?: components["schemas"]["ExportedFile"][];
            /** Id */
            id: string;
            /** Iterations */
            iterations?: components["schemas"]["MartIteration"][];
            /** Model Columns */
            model_columns?: components["schemas"]["MartColumn"][];
            /**
             * Model Sql
             * @description dbt model of the published mart
             */
            model_sql?: string | null;
            /** Model Summary */
            model_summary?: string | null;
            /** Owner Email */
            owner_email?: string | null;
            /** Owner Id */
            owner_id: string;
            /**
             * Owner Unmasked
             * @description The author may see personal data as the plans treat it
             * @default false
             */
            owner_unmasked: boolean;
            /** Project Id */
            project_id: string;
            /** Publish Error */
            publish_error?: string | null;
            /** Publish Job Id */
            publish_job_id?: string | null;
            /** Published At */
            published_at?: string | null;
            /** Published Name */
            published_name?: string | null;
            /** Published Table Id */
            published_table_id?: string | null;
            /** Question */
            question: string;
            /** Rejected By */
            rejected_by?: string | null;
            /** Rejection Reason */
            rejection_reason?: string | null;
            /** Semantic Version */
            semantic_version?: number | null;
            /** @default drafted */
            status: components["schemas"]["MartStatus"];
            /**
             * Updated At
             * Format: date-time
             */
            updated_at: string;
            /** Validated At */
            validated_at?: string | null;
        };
        /**
         * MartRequestPage
         * @description Requests, most recently updated first.
         */
        MartRequestPage: {
            /** Items */
            items: components["schemas"]["MartRequest"][];
            /** Limit */
            limit: number;
            /** Offset */
            offset: number;
            /**
             * Total
             * @description Items matching the request, all pages
             */
            total: number;
        };
        /**
         * MartRequestRun
         * @description The request, and the run working on it (follow it with GET /runs/{id}).
         */
        MartRequestRun: {
            mart_request: components["schemas"]["MartRequest"];
            run?: components["schemas"]["Job"] | null;
        };
        /** MartSpec */
        MartSpec: {
            /**
             * Axes
             * @description dimension.attribute, or a dimension name
             */
            axes?: string[];
            /** Filters */
            filters?: components["schemas"]["MartFilter"][];
            /** Limit */
            limit?: number | null;
            /**
             * Metrics
             * @description Metric names
             */
            metrics: string[];
            /**
             * Name
             * @description snake_case name of the data mart
             * @default mart
             */
            name: string;
            /** Order By */
            order_by?: components["schemas"]["OrderBy"][];
            period?: components["schemas"]["Period"] | null;
            /**
             * Time Dimension
             * @description Defaults to the main date
             */
            time_dimension?: string | null;
            time_grain?: components["schemas"]["TimeGrain"] | null;
        };
        /**
         * MartStatus
         * @enum {string}
         */
        MartStatus: "drafted" | "previewed" | "validated" | "published" | "rejected";
        /** MartValidation */
        MartValidation: {
            /** Destination */
            destination?: ("powerbi" | "superset" | "csv" | "parquet") | null;
        };
        /** Me */
        Me: {
            /** Auth Mode */
            auth_mode: string;
            /** Roles */
            roles: {
                [key: string]: components["schemas"]["Role"];
            };
            user: components["schemas"]["User"];
            /** Via */
            via: string;
        };
        /** Measure */
        Measure: {
            /** @default sum */
            aggregation: components["schemas"]["Aggregation"];
            /**
             * Description
             * @default
             */
            description: string;
            /**
             * Explanation
             * @default
             */
            explanation: string;
            /**
             * Expression
             * @description Row-level expression over fact columns, e.g. quantite * prix_unitaire
             */
            expression: string;
            /** Name */
            name: string;
        };
        /** Membership */
        Membership: {
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /**
             * Email
             * @default
             */
            email: string;
            /** Project Id */
            project_id: string;
            role: components["schemas"]["Role"];
            /** User Id */
            user_id: string;
        };
        /** MembershipUpdate */
        MembershipUpdate: {
            role: components["schemas"]["Role"];
        };
        /** Metric */
        Metric: {
            /**
             * About
             * @description Dimension the metric is about though it does not count it (a delivery to the customer): « par État » is then the customer's state
             */
            about?: string | null;
            additivity: components["schemas"]["Additivity"];
            aggregation?: components["schemas"]["MetricAggregation"] | null;
            /**
             * Column
             * @description Fact column aggregated
             */
            column?: string | null;
            /**
             * Default
             * @description Always offered to the agent
             * @default false
             */
            default: boolean;
            /**
             * Denominator
             * @description Ratio: metric name
             */
            denominator?: string | null;
            /**
             * Description
             * @default
             */
            description: string;
            /**
             * Entity
             * @description Count of an entity: the dimension whose members it counts (distinct keys of the fact, the unknown member left out)
             */
            entity?: string | null;
            /** Fact */
            fact: string;
            /** @default decimal */
            format: components["schemas"]["MetricFormat"];
            /**
             * Formula
             * @description Readable definition, e.g. sum(montant) / sum(quantite)
             */
            formula: string;
            /**
             * Hidden
             * @default false
             */
            hidden: boolean;
            /**
             * Interval
             * @description Days from the first date key column of the fact to the second (a delivery delay); rows missing either date are left out of it
             */
            interval?: string[] | null;
            /**
             * Kind
             * @default aggregate
             * @enum {string}
             */
            kind: "aggregate" | "ratio";
            /** Label */
            label: string;
            /** Name */
            name: string;
            /**
             * Non Additive Dimensions
             * @description Semi-additive: dimensions it must not be summed over
             */
            non_additive_dimensions?: string[];
            /**
             * Numerator
             * @description Ratio: metric name
             */
            numerator?: string | null;
            /**
             * Parts
             * @description Metrics this total is the sum of in the source (total = payant + gratuit): the preview measures the gap when the source disagrees with itself
             */
            parts?: string[];
            /**
             * Proposed
             * @description Derived by Forja (a delay between two dates): an engineer validates it
             * @default false
             */
            proposed: boolean;
            /** Synonyms */
            synonyms?: string[];
            /**
             * Technical
             * @description Shown to engineers only (the number of fact rows): analysts and the agent do not see it
             * @default false
             */
            technical: boolean;
            /** Unit */
            unit?: string | null;
        };
        /**
         * MetricAggregation
         * @enum {string}
         */
        MetricAggregation: "sum" | "count" | "count_distinct" | "min" | "max";
        /**
         * MetricFormat
         * @enum {string}
         */
        MetricFormat: "currency" | "integer" | "decimal" | "percent";
        /** ModelRunMetrics */
        ModelRunMetrics: {
            /** Name */
            name: string;
            /** Rows */
            rows: number;
            /** Status */
            status?: string | null;
        };
        /** NodeCounts */
        NodeCounts: {
            /**
             * Columns
             * @description Colonnes visibles (hors techniques)
             */
            columns: number | null;
            /**
             * Rows
             * @description Lignes de la table ou du fichier
             */
            rows: number | null;
            /**
             * Rules
             * @description Règles du plan de nettoyage
             */
            rules: number | null;
            /**
             * Tables
             * @description Destinations : tables publiées
             */
            tables: number | null;
        };
        /**
         * NodeRun
         * @description The run touching the node: in progress, or the last one that ended.
         */
        NodeRun: {
            /** Finished At */
            finished_at: string | null;
            /**
             * Percent
             * @description Progression du run
             */
            percent: number | null;
            /** Run Id */
            run_id: string;
            /** @description queued, running, or the outcome for this node (succeeded, failed) */
            status: components["schemas"]["JobStatus"];
            type: components["schemas"]["JobType"];
        };
        /**
         * Normalization
         * @enum {string}
         */
        Normalization: "none" | "trim" | "collapse_whitespace" | "lowercase" | "compact_uppercase";
        /** Notification */
        Notification: {
            action?: components["schemas"]["NotificationAction"] | null;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /**
             * Detail
             * @default
             */
            detail: string;
            /** Id */
            id: string;
            kind: components["schemas"]["NotificationKind"];
            /** Project Id */
            project_id?: string | null;
            /** Read At */
            read_at?: string | null;
            /** Title */
            title: string;
            /** User Id */
            user_id: string;
        };
        /**
         * NotificationAction
         * @description What the notification leads to; the front turns the target into a page.
         */
        NotificationAction: {
            /** Label */
            label: string;
            /** Target Id */
            target_id: string;
            /**
             * Target Type
             * @enum {string}
             */
            target_type: "run" | "source" | "gold_plan" | "mart" | "conversation";
        };
        /**
         * NotificationKind
         * @enum {string}
         */
        NotificationKind: "run_succeeded" | "run_failed" | "plan_review" | "mart_approval" | "mart_approved" | "mart_rejected" | "mart_published" | "ai_job_done" | "schema_drift";
        /** NotificationPage */
        NotificationPage: {
            /** Items */
            items: components["schemas"]["Notification"][];
            /** Limit */
            limit: number;
            /** Offset */
            offset: number;
            /**
             * Total
             * @description Notifications matching the filter
             */
            total: number;
            /**
             * Unread
             * @description Unread notifications of the user, all pages
             */
            unread: number;
        };
        /**
         * OptionCount
         * @description How much an option of a question covers: « 1 284 clients », « 48 210 € ».
         */
        OptionCount: {
            /**
             * Format
             * @default count
             * @enum {string}
             */
            format: "count" | "currency" | "integer" | "decimal" | "percent";
            /**
             * Unit
             * @description What is counted: clients, villes...
             * @default
             */
            unit: string;
            /** Value */
            value: number;
        };
        /** OrderBy */
        OrderBy: {
            /**
             * Direction
             * @default desc
             * @enum {string}
             */
            direction: "asc" | "desc";
            /**
             * Field
             * @description A metric or an axis of the mart
             */
            field: string;
        };
        /** Pagination */
        Pagination: {
            /**
             * Cursor Param
             * @default cursor
             */
            cursor_param: string;
            /**
             * Cursor Path
             * @description cursor: where the next cursor is, a.b.c
             */
            cursor_path?: string | null;
            /** @default none */
            kind: components["schemas"]["PaginationKind"];
            /**
             * Limit Param
             * @default limit
             */
            limit_param: string;
            /**
             * Max Pages
             * @default 10000
             */
            max_pages: number;
            /**
             * Next Url Path
             * @description next_url: where the next page URL is
             */
            next_url_path?: string | null;
            /**
             * Offset Param
             * @default offset
             */
            offset_param: string;
            /**
             * Page Param
             * @default page
             */
            page_param: string;
            /**
             * Page Size
             * @default 100
             */
            page_size: number | null;
            /**
             * Size Param
             * @default per_page
             */
            size_param: string | null;
            /**
             * Start Page
             * @default 1
             */
            start_page: number;
        };
        /**
         * PaginationKind
         * @enum {string}
         */
        PaginationKind: "none" | "page_number" | "offset" | "cursor" | "link_header" | "next_url";
        /** PasswordChange */
        PasswordChange: {
            /** Current Password */
            current_password: string;
            /** New Password */
            new_password: string;
        };
        /** Period */
        Period: {
            /**
             * End
             * @description Last day included
             */
            end?: string | null;
            /**
             * Label
             * @description As said by the user: 2024, T1 2024
             */
            label?: string | null;
            /**
             * Start
             * @description First day included
             */
            start?: string | null;
        };
        /** PiiDetection */
        PiiDetection: {
            /** Column */
            column: string;
            /** Confidence */
            confidence: number;
            level: components["schemas"]["ConfidenceLevel"];
            /** Match Ratio */
            match_ratio: number;
            /** Method */
            method: string;
            /** Name Hint */
            name_hint: boolean;
            pii_type: components["schemas"]["PiiType"];
        };
        /**
         * PiiTreatment
         * @description Treatment applied when data leaves Forja (serving database and exports).
         * @enum {string}
         */
        PiiTreatment: "hash" | "mask" | "drop" | "none";
        /**
         * PiiType
         * @enum {string}
         */
        PiiType: "email" | "phone" | "iban" | "first_name" | "last_name" | "full_name";
        /** PlanPatch */
        PlanPatch: {
            /**
             * Base Version
             * @description Version the edit was made on; refused (409) if the plan has moved since
             */
            base_version?: number | null;
            /**
             * Columns
             * @description Changes keyed by source column name
             */
            columns?: {
                [key: string]: components["schemas"]["ColumnPatch"];
            };
            /** Deduplicate */
            deduplicate?: boolean | null;
            /** @description What to do with divergent rows sharing a key value */
            key_resolution?: components["schemas"]["KeyResolution"] | null;
            /**
             * Primary Key
             * @description Source column names; an empty list removes the key
             */
            primary_key?: string[] | null;
        };
        /** PlanReview */
        PlanReview: {
            /** Pending */
            pending: number;
            /** Plan Version */
            plan_version: number;
            /** Rejected */
            rejected: number;
            /** Rules */
            rules: components["schemas"]["ReviewRule"][];
            /** Source Id */
            source_id: string;
            /** Status */
            status: string;
            /** Validated */
            validated: number;
        };
        /** PlanSamples */
        PlanSamples: {
            /** Columns */
            columns: components["schemas"]["ColumnSamples"][];
            /** Plan Version */
            plan_version: number;
            /** Sample Rows */
            sample_rows: number;
            /** Source Id */
            source_id: string;
        };
        /**
         * PlanStatus
         * @enum {string}
         */
        PlanStatus: "draft" | "approved" | "applied";
        /** PreviewColumn */
        PreviewColumn: {
            /** Name */
            name: string;
            /** Type */
            type: string;
        };
        /** PreviewResponse */
        PreviewResponse: {
            /** Columns */
            columns: string[];
            /** Limit */
            limit: number;
            /** Rows */
            rows: {
                [key: string]: unknown;
            }[];
            /** Source Id */
            source_id: string;
            /** Total Rows */
            total_rows: number;
        };
        /** PreviewTable */
        PreviewTable: {
            /** Columns */
            columns: components["schemas"]["PreviewColumn"][];
            /** Name */
            name: string;
            /** Parent */
            parent?: string | null;
            /**
             * Parent Key
             * @description Column of this table linking it
             */
            parent_key?: string | null;
            /**
             * Path
             * @description Nested lists leading to this table, outer first
             */
            path: string[];
            /** Record Count */
            record_count: number;
            /**
             * Rows
             * @description First records, flattened
             */
            rows: {
                [key: string]: unknown;
            }[];
        };
        /** PrimaryKeyPlan */
        PrimaryKeyPlan: {
            /**
             * Columns
             * @description Source column names
             */
            columns: string[];
            /** @description Rows sharing a key value at profiling, shown before approval; None when not measured (a key chosen by hand) */
            conflicts?: components["schemas"]["KeyConflicts"] | null;
            /**
             * Explanation
             * @default
             */
            explanation: string;
            /**
             * Quasi Unique
             * @description Not strictly unique at profiling: some rows will be rejected
             * @default false
             */
            quasi_unique: boolean;
            /**
             * @description Divergent rows of one key: quarantined (default), the most complete kept, or the last of the file kept
             * @default quarantine
             */
            resolution: components["schemas"]["KeyResolution"];
        };
        /** ProfileReport */
        ProfileReport: {
            /** Candidate Keys */
            candidate_keys: components["schemas"]["CandidateKey"][];
            /** Column Count */
            column_count: number;
            /** Columns */
            columns: components["schemas"]["ColumnProfile"][];
            /**
             * Compositions
             * @description Total columns and the columns they add up, with the gap measured
             */
            compositions?: components["schemas"]["Composition"][];
            duplicates: components["schemas"]["DuplicateStats"];
            /**
             * Duration Ms
             * @description Time spent profiling
             */
            duration_ms?: number | null;
            /**
             * Entities
             * @description Attributes repeated for each value of an identifier (one row per entity and period, say): candidates for a dimension
             */
            entities?: components["schemas"]["EntityAttributes"][];
            /**
             * Key Conflicts
             * @description Near keys (unique but for a few rows): the rows in conflict, measured
             */
            key_conflicts?: components["schemas"]["KeyConflicts"][];
            /** Pii */
            pii: components["schemas"]["PiiDetection"][];
            /**
             * Profiled At
             * Format: date-time
             */
            profiled_at: string;
            /**
             * Profiler Version
             * @default 2
             */
            profiler_version: string;
            quality: components["schemas"]["QualityScore"];
            /** Row Count */
            row_count: number;
            /** Sample Rows */
            sample_rows?: number | null;
            /**
             * Sampled
             * @description Type inference, top values and statistics come from a sample; row, null, distinct and duplicate counts are always exact
             * @default false
             */
            sampled: boolean;
            /** Source Id */
            source_id: string;
            /** Source Name */
            source_name: string;
            /**
             * Variants
             * @description Labels written several ways in a text column (case, accents, hyphens)
             */
            variants?: components["schemas"]["ValueVariants"][];
            /** Version */
            version?: number | null;
            /** Version Id */
            version_id?: string | null;
        };
        /** Project */
        Project: {
            architecture: components["schemas"]["Architecture"];
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /** Description */
            description?: string | null;
            /** Id */
            id: string;
            /** Name */
            name: string;
        };
        /**
         * ProjectCounters
         * @description What waits for someone, per section of the sidebar, in one request.
         */
        ProjectCounters: {
            /**
             * Gold Plan To Review
             * @description Latest Gold plan in draft (engineers)
             */
            gold_plan_to_review: boolean | null;
            /**
             * Marts To Approve
             * @description Validated data marts awaiting an approval (engineers)
             */
            marts_to_approve: number | null;
            /**
             * Plans To Review
             * @description Silver plans in draft (engineers)
             */
            plans_to_review: number | null;
            /**
             * Previews To Check
             * @description Previewed data marts of the caller
             */
            previews_to_check: number;
        };
        /** ProjectCreate */
        ProjectCreate: {
            /** @default medallion */
            architecture: components["schemas"]["Architecture"];
            /** Description */
            description?: string | null;
            /** Name */
            name: string;
        };
        /** ProjectGraph */
        ProjectGraph: {
            /** Edges */
            edges: components["schemas"]["GraphEdge"][];
            /** Lanes */
            lanes: components["schemas"]["LaneSummary"][];
            /** Nodes */
            nodes: components["schemas"]["GraphNode"][];
            /** Project Id */
            project_id: string;
            /**
             * Version
             * @description Empreinte du contenu, renvoyée aussi en ETag : un appel avec If-None-Match identique reçoit 304 sans corps
             */
            version: string;
        };
        /** ProjectSchedules */
        ProjectSchedules: {
            /** Schedules */
            schedules: components["schemas"]["Schedule"][];
            /** Timezone */
            timezone: string;
        };
        /** ProposedRelation */
        ProposedRelation: {
            /** From Column */
            from_column: string;
            /** From Table */
            from_table: string;
            /** To Column */
            to_column: string;
            /** To Table */
            to_table: string;
        };
        /** ProposeRequest */
        ProposeRequest: {
            /**
             * Use Llm
             * @description False: the rule-based proposal, a new draft version in seconds. True: the language model's proposal, kept in the run result as an alternative to compare (adopt it with /gold-plan/adopt)
             * @default false
             */
            use_llm: boolean;
        };
        /** QualityComponent */
        QualityComponent: {
            /** Details */
            details: string;
            /** Name */
            name: string;
            /** Points */
            points: number;
            /** Score */
            score: number;
            /** Weight */
            weight: number;
        };
        /** QualityScore */
        QualityScore: {
            /** Components */
            components: components["schemas"]["QualityComponent"][];
            /** Formula */
            formula: string;
            /** Issues */
            issues?: string[];
            /** Score */
            score: number;
        };
        /** Quarantine */
        Quarantine: {
            /** Columns */
            columns: string[];
            /** Limit */
            limit: number;
            /**
             * Reasons
             * @description A row failing two rules counts twice
             */
            reasons: components["schemas"]["RejectReason"][];
            /** Rows */
            rows: {
                [key: string]: unknown;
            }[];
            /**
             * Runs
             * @description Runs that quarantined rows, latest first
             */
            runs: components["schemas"]["QuarantineRun"][];
            /** Source Id */
            source_id: string;
            /** Table */
            table: string;
            /**
             * Total Rows
             * @description Rows in quarantine (for the run asked, if any)
             */
            total_rows: number;
        };
        /** QuarantineRun */
        QuarantineRun: {
            /** Rows */
            rows: number;
            /** Run Id */
            run_id: string;
        };
        /** ReadRequest */
        ReadRequest: {
            /**
             * Ids
             * @description Notifications to mark as read; all of them when omitted
             */
            ids?: string[] | null;
        };
        /** ReadResult */
        ReadResult: {
            /** Marked */
            marked: number;
            /** Unread */
            unread: number;
        };
        /** RefreshRequest */
        RefreshRequest: {
            /** Refresh Token */
            refresh_token: string;
        };
        /** Registration */
        Registration: {
            /** Name */
            name?: string | null;
            /** Password */
            password: string;
            /** Token */
            token: string;
        };
        /** RejectReason */
        RejectReason: {
            /** Reason */
            reason: string;
            /** Rows */
            rows: number;
        };
        /**
         * Relation
         * @description ``from_table.from_column`` references the key ``to_table.to_column``.
         */
        Relation: {
            /**
             * Cardinality
             * @enum {string}
             */
            cardinality: "1-1" | "N-1";
            /** Confidence */
            confidence: number;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /** Explanation */
            explanation: string;
            /** From Column */
            from_column: string;
            /**
             * From Distinct
             * @description Distinct values of from_column
             */
            from_distinct: number;
            /** From Source */
            from_source: string;
            /** From Source Id */
            from_source_id: string;
            /** From Table */
            from_table: string;
            /** Id */
            id: string;
            /**
             * Inclusion Ratio
             * @description Share of distinct from_column values found in to_column
             */
            inclusion_ratio: number;
            /** Name Similarity */
            name_similarity: number;
            origin: components["schemas"]["RelationOrigin"];
            /** Project Id */
            project_id: string;
            /**
             * Sample Size
             * @description Distinct values actually checked
             */
            sample_size: number;
            status: components["schemas"]["RelationStatus"];
            /** To Column */
            to_column: string;
            /** To Source */
            to_source: string;
            /** To Source Id */
            to_source_id: string;
            /** To Table */
            to_table: string;
            /** Type Compatible */
            type_compatible: boolean;
            /**
             * Updated At
             * Format: date-time
             */
            updated_at: string;
        };
        /** RelationCreate */
        RelationCreate: {
            /**
             * From Column
             * @description Silver column name
             */
            from_column: string;
            /** From Source Id */
            from_source_id: string;
            /**
             * To Column
             * @description Silver column name of a key
             */
            to_column: string;
            /** To Source Id */
            to_source_id: string;
        };
        /**
         * RelationOrigin
         * @enum {string}
         */
        RelationOrigin: "detected" | "manual";
        /**
         * RelationStatus
         * @enum {string}
         */
        RelationStatus: "suggested" | "confirmed" | "rejected";
        /** RestApiParams */
        RestApiParams: {
            auth?: components["schemas"]["ApiAuth"];
            /**
             * Backoff Seconds
             * @default 1
             */
            backoff_seconds: number;
            /** Base Url */
            base_url: string;
            /** Endpoints */
            endpoints?: components["schemas"]["Endpoint"][];
            /**
             * Headers
             * @description Extra headers (not secret: put keys in the auth)
             */
            headers?: {
                [key: string]: string;
            };
            /**
             * Max Retries
             * @default 5
             */
            max_retries: number;
            pagination?: components["schemas"]["Pagination"];
            /** Rate Limit Per Second */
            rate_limit_per_second?: number | null;
            /**
             * Timeout Seconds
             * @default 30
             */
            timeout_seconds: number;
        };
        /** ReviewRule */
        ReviewRule: {
            /**
             * Affected
             * @description Values or rows concerned at profiling, when known
             */
            affected?: number | null;
            /**
             * Columns
             * @description Source columns the rule acts on
             */
            columns: string[];
            confidence: components["schemas"]["ConfidenceLevel"];
            /** @description Primary key: rows sharing a key value at profiling */
            conflicts?: components["schemas"]["KeyConflicts"] | null;
            /** Decision */
            decision?: ("validated" | "rejected") | null;
            /** Explanation */
            explanation: string;
            /**
             * Id
             * @description Stable id, e.g. cast:date_inscription or normalize:trim
             */
            id: string;
            kind: components["schemas"]["ReviewRuleKind"];
            /**
             * Rejectable
             * @description False when the rule may only be edited (personal data)
             * @default true
             */
            rejectable: boolean;
            /** @description Primary key: what becomes of divergent rows of one key */
            resolution?: components["schemas"]["KeyResolution"] | null;
            /** Title */
            title: string;
        };
        /**
         * ReviewRuleKind
         * @enum {string}
         */
        ReviewRuleKind: "cast" | "normalize" | "pii" | "format" | "exclude" | "deduplicate" | "primary_key" | "sentinel" | "harmonize";
        /** ReviewUpdate */
        ReviewUpdate: {
            /**
             * Decisions
             * @description Decision by rule id; null puts the rule back to review
             */
            decisions: {
                [key: string]: ("validated" | "rejected") | null;
            };
            /**
             * Version
             * @description Version the decisions were taken on; refused (409) if the plan has moved
             */
            version?: number | null;
        };
        /**
         * Role
         * @enum {string}
         */
        Role: "admin" | "engineer" | "analyst";
        /**
         * RuleKind
         * @enum {string}
         */
        RuleKind: "castable" | "not_null" | "email_format" | "phone_format" | "iban_format";
        /** RunMetrics */
        RunMetrics: {
            dbt_tests?: components["schemas"]["DbtTestSummary"] | null;
            /**
             * Duplicates Removed
             * @default 0
             */
            duplicates_removed: number;
            /**
             * Duration Seconds
             * @default 0
             */
            duration_seconds: number;
            /** Exports */
            exports?: components["schemas"]["ExportedFile"][];
            /** Llm Calls */
            llm_calls?: components["schemas"]["LLMUsage"][];
            /** Loads */
            loads?: components["schemas"]["LoadMetrics"][];
            /** Models */
            models?: components["schemas"]["ModelRunMetrics"][];
            /**
             * Profiled Sources
             * @default 0
             */
            profiled_sources: number;
            /**
             * Relations Detected
             * @default 0
             */
            relations_detected: number;
            /**
             * Rows Loaded
             * @default 0
             */
            rows_loaded: number;
            /**
             * Rows Read
             * @default 0
             */
            rows_read: number;
            /**
             * Rows Rejected
             * @default 0
             */
            rows_rejected: number;
            /**
             * Rows Valid
             * @default 0
             */
            rows_valid: number;
            /** Serving Path */
            serving_path?: string | null;
            /** Sources */
            sources?: components["schemas"]["SourceRunMetrics"][];
            /** Unknown Member Rows */
            unknown_member_rows?: components["schemas"]["UnknownMemberRows"][];
        };
        /**
         * RunPage
         * @description Runs of a project, newest first.
         */
        RunPage: {
            /** Items */
            items: components["schemas"]["Job"][];
            /** Limit */
            limit: number;
            /** Offset */
            offset: number;
            /**
             * Total
             * @description Items matching the request, all pages
             */
            total: number;
        };
        /** RunRequest */
        RunRequest: {
            /**
             * Chain
             * @description load: then build Silver, Gold, the published data marts and serving, with the approved plans
             * @default false
             */
            chain: boolean;
            /**
             * Connection Id
             * @description load: the connection whose sources are loaded
             */
            connection_id?: string | null;
            /** Csv Delimiter */
            csv_delimiter?: string | null;
            /**
             * Formats
             * @description export: file formats written next to the serving database
             */
            formats?: components["schemas"]["ExportFormat"][];
            /**
             * Full Refresh
             * @description build_silver: rebuild Silver tables from all Bronze batches
             * @default false
             */
            full_refresh: boolean;
            /**
             * Mart Request Id
             * @description mart_request and publish_mart: the request processed
             */
            mart_request_id?: string | null;
            /** Schedule Id */
            schedule_id?: string | null;
            /**
             * Source Ids
             * @description Sources to process; all sources of the project by default
             */
            source_ids?: string[] | null;
            /**
             * Trigger
             * @description load: started by someone or by a schedule
             * @default manual
             * @enum {string}
             */
            trigger: "manual" | "schedule";
            type: components["schemas"]["JobType"];
            /**
             * Upload Id
             * @description ingest: the completed upload
             */
            upload_id?: string | null;
            /**
             * Use Llm
             * @description gold_proposal: false, the rule-based proposal (a new draft version); true, the configured LLM's proposal, kept in the result as an alternative to compare
             * @default false
             */
            use_llm: boolean;
        };
        /** SampleValue */
        SampleValue: {
            /** After */
            after: string | null;
            /** Before */
            before: string | null;
            /**
             * Count
             * @description Rows of the sample with this value
             */
            count: number;
            /**
             * Invalid
             * @description The value does not convert: quarantine, or empty
             */
            invalid: boolean;
        };
        /**
         * ScdType
         * @enum {string}
         */
        ScdType: "scd1" | "scd2";
        /** Schedule */
        Schedule: {
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /** Created By */
            created_by?: string | null;
            /** Description */
            description: string;
            /**
             * Enabled
             * @default true
             */
            enabled: boolean;
            /** Id */
            id: string;
            /** Last Job Id */
            last_job_id?: string | null;
            /** Last Run At */
            last_run_at?: string | null;
            /** Last Status */
            last_status?: string | null;
            /** Next Run At */
            next_run_at?: string | null;
            /** Project Id */
            project_id: string;
            spec: components["schemas"]["ScheduleSpec"];
            /** Target Id */
            target_id: string;
            /**
             * Target Type
             * @enum {string}
             */
            target_type: "source" | "connection";
            /**
             * Text
             * @description The phrase typed in the interface
             */
            text?: string | null;
            /** Timezone */
            timezone: string;
            /**
             * Updated At
             * Format: date-time
             */
            updated_at: string;
        };
        /**
         * ScheduleInterpretation
         * @description What a typed phrase means, before it is saved.
         */
        ScheduleInterpretation: {
            /** Cron */
            cron: string | null;
            /** Description */
            description: string;
            /** Next Runs */
            next_runs: string[];
            spec: components["schemas"]["ScheduleSpec"];
            /** Text */
            text: string;
            /** Timezone */
            timezone: string;
        };
        /**
         * ScheduleKind
         * @enum {string}
         */
        ScheduleKind: "manual" | "hourly" | "daily" | "weekly" | "cron";
        /** ScheduleParseRequest */
        ScheduleParseRequest: {
            /** Text */
            text: string;
        };
        /**
         * ScheduleSpec
         * @description When loads run. Weekdays: 0 is Monday.
         */
        ScheduleSpec: {
            /** Cron */
            cron?: string | null;
            /**
             * Hour
             * @default 6
             */
            hour: number;
            /** @default manual */
            kind: components["schemas"]["ScheduleKind"];
            /**
             * Minute
             * @default 0
             */
            minute: number;
            /** Weekdays */
            weekdays?: number[];
        };
        /** ScheduleUpdate */
        ScheduleUpdate: {
            /**
             * Enabled
             * @default true
             */
            enabled: boolean;
            /** @description Or text, in plain French */
            spec?: components["schemas"]["ScheduleSpec"] | null;
            /** Text */
            text?: string | null;
        };
        /**
         * SchemaDrift
         * @description Differences between a source version and the previous one.
         */
        SchemaDrift: {
            /** Added */
            added?: string[];
            /** Has Drift */
            readonly has_drift: boolean;
            /** Previous Version */
            previous_version: number;
            /** Removed */
            removed?: string[];
            /** Type Changed */
            type_changed?: components["schemas"]["TypeChange"][];
        };
        /** SemanticDimension */
        SemanticDimension: {
            /** Attributes */
            attributes?: components["schemas"]["Attribute"][];
            /** @description Set on a layer projected onto a fact reached by a bridge */
            bridge?: components["schemas"]["Bridge"] | null;
            /**
             * Column
             * @description Time dimension: the fact column it reads, shown in details only
             */
            column?: string | null;
            /**
             * Description
             * @default
             */
            description: string;
            /**
             * Display Attribute
             * @description Attribute used when the dimension is asked for by name
             */
            display_attribute?: string | null;
            /** Fact */
            fact: string;
            /**
             * Fact Key
             * @description Foreign key column of the fact
             */
            fact_key?: string | null;
            /**
             * Hidden
             * @default false
             */
            hidden: boolean;
            /** Hierarchies */
            hierarchies?: components["schemas"]["Hierarchy"][];
            /**
             * Historized
             * @description SCD2: attributes as they were at the fact date
             * @default false
             */
            historized: boolean;
            /**
             * Kind
             * @enum {string}
             */
            kind: "standard" | "degenerate" | "time";
            /** Label */
            label: string;
            /**
             * Links
             * @description Other facts using this dimension, with their key (conformed dimension)
             */
            links?: components["schemas"]["DimensionLink"][];
            /** Name */
            name: string;
            /**
             * Primary
             * @description Time dimension: the main date of its fact, the one a period filters on
             * @default false
             */
            primary: boolean;
            /** Synonyms */
            synonyms?: string[];
            /**
             * Table
             * @description Gold table: dim_*, dim_date, or the fact (degenerate)
             */
            table: string;
            /**
             * Table Key
             * @description Key column of the dimension
             */
            table_key?: string | null;
            /** @description Time dimension: the finest level it holds (annee for a year column) */
            time_level?: components["schemas"]["TimeGrain"] | null;
        };
        /** SemanticLayer */
        SemanticLayer: {
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /** Created By */
            created_by?: string | null;
            /** Default Time Dimension */
            default_time_dimension?: string | null;
            /** Dimensions */
            dimensions?: components["schemas"]["SemanticDimension"][];
            /** Gold Plan Version */
            gold_plan_version: number;
            /** Id */
            id: string;
            /** Metrics */
            metrics?: components["schemas"]["Metric"][];
            /**
             * Overrides
             * @description Manual edits applied on top of the generated layer
             */
            overrides?: components["schemas"]["SemanticOverride"][];
            /** Project Id */
            project_id: string;
            /** Version */
            version: number;
        };
        /**
         * SemanticOverride
         * @description A manual edit of one element; ``None`` keeps the generated value.
         */
        SemanticOverride: {
            /**
             * Add Synonyms
             * @description Added to the synonyms
             */
            add_synonyms?: string[];
            /** Description */
            description?: string | null;
            /** Hidden */
            hidden?: boolean | null;
            /** Label */
            label?: string | null;
            /**
             * Synonyms
             * @description Replaces the generated synonyms when set
             */
            synonyms?: string[] | null;
            /**
             * Target
             * @description metric:<name>, dimension:<name> or attribute:<dimension>.<attribute>
             */
            target: string;
            /** Updated At */
            updated_at?: string | null;
            /** Updated By */
            updated_by?: string | null;
            /**
             * Validated
             * @description Metric proposed by Forja: validated by an engineer
             */
            validated?: boolean | null;
            /**
             * Value Labels
             * @description Attribute: readable labels of coded values, merged into the generated ones (an empty label restores the stored value)
             */
            value_labels?: {
                [key: string]: string;
            } | null;
        };
        /** SemanticPatch */
        SemanticPatch: {
            /** Overrides */
            overrides: components["schemas"]["SemanticOverride"][];
        };
        /**
         * SilverType
         * @description Types of Silver columns, named as in DuckDB.
         * @enum {string}
         */
        SilverType: "bigint" | "double" | "decimal(18,2)" | "boolean" | "date" | "timestamp" | "varchar";
        /**
         * Source
         * @description A logical source. Descriptive fields reflect its latest version.
         */
        Source: {
            /** Bronze Path */
            bronze_path: string;
            /** Column Count */
            column_count: number;
            /** Columns */
            columns: components["schemas"]["ColumnSchema"][];
            /** Delimiter */
            delimiter?: string | null;
            /** Encoding */
            encoding?: string | null;
            format: components["schemas"]["SourceFormat"];
            /** Id */
            id: string;
            /**
             * Ingested At
             * Format: date-time
             */
            ingested_at: string;
            /** Latest Version Id */
            latest_version_id?: string | null;
            /** Name */
            name: string;
            /** @description The connection the source is loaded from, if any */
            origin?: components["schemas"]["SourceOrigin"] | null;
            /** Original Filename */
            original_filename: string;
            /** Project Id */
            project_id: string;
            /** Quality Score */
            quality_score?: number | null;
            /** Row Count */
            row_count: number;
            schema_drift?: components["schemas"]["SchemaDrift"] | null;
            /** Sheet Name */
            sheet_name?: string | null;
            /**
             * Version
             * @default 1
             */
            version: number;
            /** Warnings */
            warnings?: string[];
        };
        /**
         * SourceFeed
         * @description A Forja source loaded from a connection; the source exists after the first load.
         */
        SourceFeed: {
            /** Connection Id */
            connection_id: string;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /** Cursor Column */
            cursor_column?: string | null;
            /**
             * Cursor Value
             * @description Highest cursor value loaded (incremental mode)
             */
            cursor_value?: string | null;
            /**
             * Include Children
             * @description API: nested lists as tables
             * @default true
             */
            include_children: boolean;
            /** Last Loaded At */
            last_loaded_at?: string | null;
            /** Last Rows */
            last_rows?: number | null;
            /**
             * Lookback Minutes
             * @default 0
             */
            lookback_minutes: number;
            /**
             * Lookback Values
             * @default 0
             */
            lookback_values: number;
            /** @default full */
            mode: components["schemas"]["LoadMode"];
            /**
             * Name
             * @description Name of the source, proposed until its first load
             */
            name: string;
            object: components["schemas"]["FeedObject"];
            /** Source Id */
            source_id: string;
            /**
             * Updated At
             * Format: date-time
             */
            updated_at: string;
        };
        /**
         * SourceFormat
         * @enum {string}
         */
        SourceFormat: "csv" | "excel" | "parquet" | "json" | "database" | "api";
        /**
         * SourceOrigin
         * @description Shown on a source: the connection it comes from and how it is loaded.
         */
        SourceOrigin: {
            /** Connection Id */
            connection_id: string;
            /** Connection Name */
            connection_name: string;
            connection_type: components["schemas"]["ConnectionType"];
            /** Cursor Column */
            cursor_column?: string | null;
            /** Last Loaded At */
            last_loaded_at?: string | null;
            mode: components["schemas"]["LoadMode"];
            /** Object */
            object: string;
        };
        /** SourceRunMetrics */
        SourceRunMetrics: {
            /**
             * Duplicates Removed
             * @default 0
             */
            duplicates_removed: number;
            /** Full Refresh */
            full_refresh: boolean;
            /** Model */
            model: string;
            /** Model Status */
            model_status?: string | null;
            /** Plan Version */
            plan_version: number;
            /**
             * Rows Already Processed
             * @default 0
             */
            rows_already_processed: number;
            /**
             * Rows Read
             * @description Bronze rows not processed by a previous run
             */
            rows_read: number;
            /**
             * Rows Rejected
             * @default 0
             */
            rows_rejected: number;
            /**
             * Rows Superseded
             * @description Older rows of a key replaced by a more recent one in the same run
             * @default 0
             */
            rows_superseded: number;
            /**
             * Rows Valid
             * @default 0
             */
            rows_valid: number;
            /** Source Id */
            source_id: string;
            /** Source Name */
            source_name: string;
        };
        /**
         * SourceVersion
         * @description One ingested batch of a source. ``id`` is the ``_batch_id`` written in Bronze.
         */
        SourceVersion: {
            /** Bronze Path */
            bronze_path: string;
            /** Columns */
            columns: components["schemas"]["ColumnSchema"][];
            /** Delimiter */
            delimiter?: string | null;
            /** Encoding */
            encoding?: string | null;
            format: components["schemas"]["SourceFormat"];
            /** Id */
            id: string;
            /**
             * Ingested At
             * Format: date-time
             */
            ingested_at: string;
            /**
             * New Row Count
             * @description Rows whose _row_hash was not in earlier versions
             */
            new_row_count: number;
            /** Original Filename */
            original_filename: string;
            /** Row Count */
            row_count: number;
            schema_drift?: components["schemas"]["SchemaDrift"] | null;
            /** Sheet Name */
            sheet_name?: string | null;
            /** Source Id */
            source_id: string;
            /** Version */
            version: number;
            /** Warnings */
            warnings?: string[];
        };
        /** SummaryPart */
        SummaryPart: {
            term?: components["schemas"]["SummaryTerm"] | null;
            /** Text */
            text: string;
        };
        /**
         * SummaryTerm
         * @description An element of the spec underlined in the summary, with what it can become.
         */
        SummaryTerm: {
            /**
             * Current
             * @description The option in use, if listed
             */
            current?: number | null;
            /**
             * Index
             * @description Position in the spec list (metrics, axes...)
             * @default 0
             */
            index: number;
            /**
             * Kind
             * @enum {string}
             */
            kind: "metric" | "grain" | "axis" | "period" | "filter" | "limit";
            /**
             * Options
             * @description Choices the user reads
             */
            options?: string[];
            /**
             * Question
             * @default
             */
            question: string;
        };
        /** SynonymProposal */
        SynonymProposal: {
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /** Id */
            id: string;
            /** Mart Request Id */
            mart_request_id?: string | null;
            /**
             * Origin
             * @description dictionary: a French word for an English name, proposed by Forja
             * @default analyst
             * @enum {string}
             */
            origin: "analyst" | "dictionary";
            /** Project Id */
            project_id: string;
            /** Proposed By */
            proposed_by: string;
            /** Reviewed At */
            reviewed_at?: string | null;
            /** Reviewed By */
            reviewed_by?: string | null;
            /**
             * Status
             * @default pending
             * @enum {string}
             */
            status: "pending" | "accepted" | "rejected";
            /** Synonym */
            synonym: string;
            /**
             * Target
             * @description metric:<name>, dimension:<name> or attribute:<dim>.<attr>
             */
            target: string;
        };
        /** SynonymProposalCreate */
        SynonymProposalCreate: {
            /** Mart Request Id */
            mart_request_id?: string | null;
            /** Synonym */
            synonym: string;
            /** Target */
            target: string;
        };
        /**
         * TableLayer
         * @enum {string}
         */
        TableLayer: "silver" | "gold" | "mart";
        /** TablePreview */
        TablePreview: {
            /** Columns */
            columns: string[];
            /** Limit */
            limit: number;
            /** Rows */
            rows: {
                [key: string]: unknown;
            }[];
            /** Table Id */
            table_id: string;
            /** Total Rows */
            total_rows: number;
        };
        /** TableSelection */
        TableSelection: {
            /** Cursor Column */
            cursor_column?: string | null;
            /**
             * Lookback Minutes
             * @description Incremental on a date: read again the last N minutes before the cursor (rows committed late); rows already loaded are left out by _row_hash
             * @default 0
             */
            lookback_minutes: number;
            /**
             * Lookback Values
             * @description Incremental on an increasing number: read again the last N values
             * @default 0
             */
            lookback_values: number;
            /** @default full */
            mode: components["schemas"]["LoadMode"];
            /** Schema Name */
            schema_name: string;
            /** Table */
            table: string;
        };
        /** TableUpdate */
        TableUpdate: {
            /**
             * Publish
             * @description Publish the table to the serving database (Gold tables are by default)
             */
            publish: boolean;
        };
        /** TermCorrection */
        TermCorrection: {
            /**
             * Option
             * @description Index of the chosen option of that term
             */
            option: number;
            /**
             * Term
             * @description Index of the term among the summary parts
             */
            term: number;
            /**
             * Version
             * @description Version whose summary was read
             */
            version: number;
        };
        /**
         * TimeGrain
         * @enum {string}
         */
        TimeGrain: "jour" | "semaine" | "mois" | "trimestre" | "annee";
        /** TokenPair */
        TokenPair: {
            /** Access Token */
            access_token: string;
            /**
             * Expires In
             * @description Lifetime of the access token, in seconds
             */
            expires_in: number;
            /**
             * Must Change Password
             * @default false
             */
            must_change_password: boolean;
            /** Refresh Token */
            refresh_token: string;
            /**
             * Token Type
             * @default bearer
             * @constant
             */
            token_type: "bearer";
        };
        /** TopValue */
        TopValue: {
            /** Count */
            count: number;
            /** Pct */
            pct: number;
            /** Value */
            value: string;
        };
        /** TransformationPlan */
        TransformationPlan: {
            /** Based On Source Version */
            based_on_source_version: number;
            /** Columns */
            columns: components["schemas"]["ColumnPlan"][];
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            deduplication?: components["schemas"]["DeduplicationPlan"];
            /** Id */
            id: string;
            /** Model Name */
            model_name: string;
            primary_key?: components["schemas"]["PrimaryKeyPlan"] | null;
            /** Project Id */
            project_id: string;
            /**
             * Reviews
             * @description Review decisions by rule id (see GET /sources/{id}/plan/review)
             */
            reviews?: {
                [key: string]: "validated" | "rejected";
            };
            /** Source Id */
            source_id: string;
            /** Source Name */
            source_name: string;
            status: components["schemas"]["PlanStatus"];
            /**
             * Summary
             * @default
             */
            summary: string;
            /**
             * Updated At
             * Format: date-time
             */
            updated_at: string;
            /** Version */
            version: number;
            /** Warnings */
            warnings?: string[];
        };
        /** TypeChange */
        TypeChange: {
            /** Column */
            column: string;
            /**
             * Level
             * @enum {string}
             */
            level: "physical" | "inferred";
            /** New Type */
            new_type: string;
            /** Previous Type */
            previous_type: string;
        };
        /** TypeInference */
        TypeInference: {
            /** Decimal Separator */
            decimal_separator?: ("," | ".") | null;
            /**
             * Format
             * @description strptime format for dates
             */
            format?: string | null;
            /**
             * From Text
             * @description True when the type was inferred from text values
             */
            from_text: boolean;
            inferred_type: components["schemas"]["InferredType"];
            /**
             * Leading Zeros
             * @description Integers padded with leading zeros ("03"): the zeros are dropped
             * @default false
             */
            leading_zeros: boolean;
            /**
             * Match Ratio
             * @description Share of values matching the type
             */
            match_ratio: number;
            /**
             * Max Decimals
             * @description Most fractional digits seen in a decimal column
             */
            max_decimals?: number | null;
            /** @description Type matched by most, but not enough, values */
            near_type?: components["schemas"]["InferredType"] | null;
            /** Near Type Ratio */
            near_type_ratio?: number | null;
            /** Physical Type */
            physical_type: string;
            /**
             * Sentinel Count
             * @description Rows holding one of the placeholders
             * @default 0
             */
            sentinel_count: number;
            /**
             * Sentinels
             * @description Placeholders written instead of a value (Inconnu, NC, N/A), as written; left out of the type inference
             */
            sentinels?: string[];
        };
        /**
         * UnknownMemberRows
         * @description Fact rows whose key matched no dimension member and took the unknown member.
         */
        UnknownMemberRows: {
            /** Dimension */
            dimension: string;
            /** Fact */
            fact: string;
            /** Key */
            key: string;
            /** Rows */
            rows: number;
        };
        /** UploadCreate */
        UploadCreate: {
            /** Filename */
            filename: string;
            /**
             * Fingerprint
             * @description Client-side identity of the file (name, size, date): an unfinished session for the same file is resumed instead of starting over
             */
            fingerprint?: string | null;
            /** @default auto */
            mode: components["schemas"]["IngestMode"];
            /** Size */
            size: number;
            /** Source Id */
            source_id?: string | null;
        };
        /** UploadSession */
        UploadSession: {
            /** Chunk Size */
            chunk_size: number;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /** Created By */
            created_by?: string | null;
            /** Error */
            error?: string | null;
            /**
             * Expires At
             * Format: date-time
             */
            expires_at: string;
            /** Filename */
            filename: string;
            /** Fingerprint */
            fingerprint?: string | null;
            /** Id */
            id: string;
            /**
             * Job Id
             * @description The run ingesting the file
             */
            job_id?: string | null;
            /** @default auto */
            mode: components["schemas"]["IngestMode"];
            /** Project Id */
            project_id: string;
            /**
             * Received
             * @default 0
             */
            received: number;
            /** Size */
            size: number;
            /** Source Id */
            source_id?: string | null;
            /** @default receiving */
            status: components["schemas"]["UploadStatus"];
            /**
             * Updated At
             * Format: date-time
             */
            updated_at: string;
        };
        /**
         * UploadStatus
         * @enum {string}
         */
        UploadStatus: "receiving" | "complete" | "ingested" | "failed" | "cancelled";
        /** User */
        User: {
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /**
             * Disabled
             * @default false
             */
            disabled: boolean;
            /** Email */
            email: string;
            /** Id */
            id: string;
            /**
             * Identity Provider
             * @description password, or a future oidc
             * @default password
             */
            identity_provider: string;
            /**
             * Is Admin
             * @description Instance administrator
             * @default false
             */
            is_admin: boolean;
            /**
             * Must Change Password
             * @default false
             */
            must_change_password: boolean;
            /**
             * Name
             * @description Name shown in the interface
             */
            name?: string | null;
        };
        /** ValidationError */
        ValidationError: {
            /** Context */
            ctx?: Record<string, never>;
            /** Input */
            input?: unknown;
            /** Location */
            loc: (string | number)[];
            /** Message */
            msg: string;
            /** Error Type */
            type: string;
        };
        /** ValidationIssue */
        ValidationIssue: {
            /** Code */
            code: string;
            /**
             * Location
             * @default
             */
            location: string;
            /** Message */
            message: string;
            /**
             * Severity
             * @enum {string}
             */
            severity: "error" | "warning";
        };
        /**
         * ValidityRule
         * @description A row failing an enabled rule is quarantined in the rejects table.
         */
        ValidityRule: {
            /**
             * Enabled
             * @default true
             */
            enabled: boolean;
            /**
             * Explanation
             * @default
             */
            explanation: string;
            kind: components["schemas"]["RuleKind"];
        };
        /**
         * ValueVariants
         * @description Spellings of one label that differ only by case, accents, hyphens or spaces
         *     (« Ile-de-France », « ÎLE DE FRANCE »): the most frequent one is proposed for all.
         */
        ValueVariants: {
            /** Canonical */
            canonical: string;
            /** Column */
            column: string;
            /**
             * Spellings
             * @description Each spelling and its rows, canonical too
             */
            spellings: {
                [key: string]: number;
            };
        };
        /** WarehouseTable */
        WarehouseTable: {
            /**
             * Built At
             * Format: date-time
             */
            built_at: string;
            /** Columns */
            columns: components["schemas"]["ColumnSchema"][];
            /** Id */
            id: string;
            /** Last Run Id */
            last_run_id?: string | null;
            /** @default silver */
            layer: components["schemas"]["TableLayer"];
            /** Name */
            name: string;
            /**
             * Owner Id
             * @description Data marts: the requesting user
             */
            owner_id?: string | null;
            /**
             * Plan Version
             * @description Version of the Silver plan, or of the Gold plan
             */
            plan_version: number;
            /** Project Id */
            project_id: string;
            /**
             * Publish
             * @description Published to the serving database (Gold tables by default)
             * @default false
             */
            publish: boolean;
            /**
             * Rejected Count
             * @default 0
             */
            rejected_count: number;
            /** Row Count */
            row_count: number;
            /**
             * Source Id
             * @description Silver tables: their source
             */
            source_id?: string | null;
        };
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
};
export type $defs = Record<string, never>;
export interface operations {
    instance_audit_audit_get: {
        parameters: {
            query?: {
                action?: string | null;
                limit?: number;
                object_type?: string | null;
                offset?: number;
                since?: string | null;
                /** @description Words found in the entry */
                text?: string | null;
                /** @description An email, or « système » */
                user?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "facets": {
                     *         "actions": [
                     *           "agent.request",
                     *           "auth.login"
                     *         ],
                     *         "objects": [
                     *           "mart_request",
                     *           "connection"
                     *         ],
                     *         "users": [
                     *           "ingenieur@demo.forja.local",
                     *           "admin@forja.local"
                     *         ]
                     *       },
                     *       "items": [
                     *         {
                     *           "action": "settings.llm_test",
                     *           "at": "2026-11-16T16:18:11.670179Z",
                     *           "details": {
                     *             "ok": true,
                     *             "provider": "none"
                     *           },
                     *           "id": "afa6d2791bc64b7a8ea2bbeaaafa366b",
                     *           "object_id": "llm",
                     *           "object_type": "settings",
                     *           "project_id": null,
                     *           "user_email": "admin@forja.local",
                     *           "user_id": "c48c0711f7af4235962235ef002d1c85"
                     *         },
                     *         {
                     *           "action": "settings.llm",
                     *           "at": "2026-11-16T16:18:11.635703Z",
                     *           "details": {
                     *             "api_key_changed": false,
                     *             "model": null,
                     *             "provider": "none"
                     *           },
                     *           "id": "d3fcb3971eeb489aa7e93e24df293ab7",
                     *           "object_id": "llm",
                     *           "object_type": "settings",
                     *           "project_id": null,
                     *           "user_email": "admin@forja.local",
                     *           "user_id": "c48c0711f7af4235962235ef002d1c85"
                     *         }
                     *       ],
                     *       "limit": 2,
                     *       "offset": 0,
                     *       "total": 71
                     *     }
                     */
                    "application/json": components["schemas"]["AuditPage"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_api_keys_auth_api_keys_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example [
                     *       {
                     *         "created_at": "2026-11-16T16:17:34.406004Z",
                     *         "id": "2e52f7c0eb7548a58a498585ffabccce",
                     *         "last_used_at": null,
                     *         "name": "Power BI",
                     *         "prefix": "5178f9a8",
                     *         "revoked_at": null,
                     *         "user_id": "c48c0711f7af4235962235ef002d1c85"
                     *       }
                     *     ]
                     */
                    "application/json": components["schemas"]["ApiKey"][];
                };
            };
        };
    };
    create_api_key_auth_api_keys_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ApiKeyCreate"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "created_at": "2026-11-16T16:17:34.406004Z",
                     *       "id": "2e52f7c0eb7548a58a498585ffabccce",
                     *       "key": "fja_5178f9a8_…",
                     *       "last_used_at": null,
                     *       "name": "Power BI",
                     *       "prefix": "5178f9a8",
                     *       "revoked_at": null,
                     *       "user_id": "c48c0711f7af4235962235ef002d1c85"
                     *     }
                     */
                    "application/json": components["schemas"]["CreatedApiKey"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    revoke_api_key_auth_api_keys__key_id__delete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                key_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "created_at": "2026-11-16T16:17:34.406004Z",
                     *       "id": "2e52f7c0eb7548a58a498585ffabccce",
                     *       "last_used_at": null,
                     *       "name": "Power BI",
                     *       "prefix": "5178f9a8",
                     *       "revoked_at": "2026-11-16T16:17:34.443988Z",
                     *       "user_id": "c48c0711f7af4235962235ef002d1c85"
                     *     }
                     */
                    "application/json": components["schemas"]["ApiKey"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    lookup_invitation_auth_invitations_lookup_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["InvitationLookup"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "email": "nouveau@exemple.fr",
                     *       "expires_at": "2026-11-23T16:17:34.592974Z",
                     *       "project_name": "Démo e-commerce",
                     *       "role": "analyst",
                     *       "status": "valid"
                     *     }
                     */
                    "application/json": components["schemas"]["InvitationStatus"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    login_auth_login_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["LoginRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "access_token": "eyJhbGciOiJIUzI1NiIs…",
                     *       "expires_in": 900,
                     *       "must_change_password": true,
                     *       "refresh_token": "frt_…",
                     *       "token_type": "bearer"
                     *     }
                     */
                    "application/json": components["schemas"]["TokenPair"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    logout_auth_logout_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    me_auth_me_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "auth_mode": "multi",
                     *       "roles": {},
                     *       "user": {
                     *         "created_at": "2026-11-16T16:16:32.403231Z",
                     *         "disabled": false,
                     *         "email": "admin@forja.local",
                     *         "id": "c48c0711f7af4235962235ef002d1c85",
                     *         "identity_provider": "password",
                     *         "is_admin": true,
                     *         "must_change_password": false,
                     *         "name": null
                     *       },
                     *       "via": "password"
                     *     }
                     */
                    "application/json": components["schemas"]["Me"];
                };
            };
        };
    };
    change_password_auth_password_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["PasswordChange"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "access_token": "eyJhbGciOiJIUzI1NiIs…",
                     *       "expires_in": 900,
                     *       "must_change_password": false,
                     *       "refresh_token": "frt_…",
                     *       "token_type": "bearer"
                     *     }
                     */
                    "application/json": components["schemas"]["TokenPair"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    refresh_auth_refresh_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RefreshRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "access_token": "eyJhbGciOiJIUzI1NiIs…",
                     *       "expires_in": 900,
                     *       "must_change_password": false,
                     *       "refresh_token": "frt_…",
                     *       "token_type": "bearer"
                     *     }
                     */
                    "application/json": components["schemas"]["TokenPair"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    register_auth_register_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["Registration"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "access_token": "eyJhbGciOiJIUzI1NiIs…",
                     *       "expires_in": 900,
                     *       "must_change_password": false,
                     *       "refresh_token": "frt_…",
                     *       "token_type": "bearer"
                     *     }
                     */
                    "application/json": components["schemas"]["TokenPair"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_users_auth_users_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example [
                     *       {
                     *         "created_at": "2026-11-16T16:16:32.403231Z",
                     *         "disabled": false,
                     *         "email": "admin@forja.local",
                     *         "id": "c48c0711f7af4235962235ef002d1c85",
                     *         "identity_provider": "password",
                     *         "is_admin": true,
                     *         "must_change_password": false,
                     *         "name": null
                     *       },
                     *       {
                     *         "created_at": "2026-11-16T16:17:07.568240Z",
                     *         "disabled": false,
                     *         "email": "ingenieur@demo.forja.local",
                     *         "id": "7a1723dd00c74a45bfcd68c654300df5",
                     *         "identity_provider": "password",
                     *         "is_admin": false,
                     *         "must_change_password": false,
                     *         "name": null
                     *       }
                     *     ]
                     */
                    "application/json": components["schemas"]["User"][];
                };
            };
        };
    };
    get_connection_connections__connection_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                connection_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "active_run": null,
                     *       "created_at": "2026-11-16T16:18:06.335563Z",
                     *       "created_by": "7a1723dd00c74a45bfcd68c654300df5",
                     *       "id": "5fc30999ac9f40afb1a7099620220d12",
                     *       "last_loaded_at": "2026-11-16T16:18:09.372703Z",
                     *       "last_test": null,
                     *       "name": "Boutique en ligne (API)",
                     *       "params": {
                     *         "auth": {
                     *           "client_id": null,
                     *           "key_in": "header",
                     *           "key_name": null,
                     *           "kind": "bearer",
                     *           "scope": null,
                     *           "token_url": null,
                     *           "username": null
                     *         },
                     *         "backoff_seconds": 1,
                     *         "base_url": "http://127.0.0.1:58505/v1",
                     *         "endpoints": [
                     *           {
                     *             "incremental": {
                     *               "cursor_field": "updated_at",
                     *               "initial_value": null,
                     *               "lookback_minutes": 0,
                     *               "lookback_values": 0,
                     *               "param": "depuis"
                     *             },
                     *             "name": "commandes",
                     *             "params": {},
                     *             "path": "/commandes",
                     *             "primary_key": null,
                     *             "records_path": null
                     *           }
                     *         ],
                     *         "headers": {},
                     *         "max_retries": 5,
                     *         "pagination": {
                     *           "cursor_param": "cursor",
                     *           "cursor_path": null,
                     *           "kind": "page_number",
                     *           "limit_param": "limit",
                     *           "max_pages": 10000,
                     *           "next_url_path": null,
                     *           "offset_param": "offset",
                     *           "page_param": "page",
                     *           "page_size": 3,
                     *           "size_param": "per_page",
                     *           "start_page": 1
                     *         },
                     *         "rate_limit_per_second": 5,
                     *         "timeout_seconds": 30
                     *       },
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "schedule": null,
                     *       "secrets_set": [
                     *         "token"
                     *       ],
                     *       "sources": [
                     *         {
                     *           "cursor_column": "updated_at",
                     *           "last_loaded_at": "2026-11-16T16:18:08.503971Z",
                     *           "last_rows": 5,
                     *           "loaded": true,
                     *           "mode": "incremental",
                     *           "object": "commandes",
                     *           "source_id": "cf941a1c0c194712911cf904ba9a5864",
                     *           "source_name": "commandes_2"
                     *         },
                     *         {
                     *           "cursor_column": null,
                     *           "last_loaded_at": "2026-11-16T16:18:09.372703Z",
                     *           "last_rows": 6,
                     *           "loaded": true,
                     *           "mode": "incremental",
                     *           "object": "commandes.lignes",
                     *           "source_id": "0cbbc386a7de479698bd679866e50061",
                     *           "source_name": "commandes__lignes"
                     *         }
                     *       ],
                     *       "type": "rest_api",
                     *       "updated_at": "2026-11-16T16:18:06.810124Z"
                     *     }
                     */
                    "application/json": components["schemas"]["ConnectionView"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    delete_connection_connections__connection_id__delete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                connection_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    update_connection_connections__connection_id__patch: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                connection_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ConnectionUpdate"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "active_run": null,
                     *       "created_at": "2026-11-16T16:18:06.335563Z",
                     *       "created_by": "7a1723dd00c74a45bfcd68c654300df5",
                     *       "id": "5fc30999ac9f40afb1a7099620220d12",
                     *       "last_loaded_at": null,
                     *       "last_test": null,
                     *       "name": "Boutique en ligne (API)",
                     *       "params": {
                     *         "auth": {
                     *           "client_id": null,
                     *           "key_in": "header",
                     *           "key_name": null,
                     *           "kind": "bearer",
                     *           "scope": null,
                     *           "token_url": null,
                     *           "username": null
                     *         },
                     *         "backoff_seconds": 1,
                     *         "base_url": "http://127.0.0.1:58505/v1",
                     *         "endpoints": [
                     *           {
                     *             "incremental": {
                     *               "cursor_field": "updated_at",
                     *               "initial_value": null,
                     *               "lookback_minutes": 0,
                     *               "lookback_values": 0,
                     *               "param": "depuis"
                     *             },
                     *             "name": "commandes",
                     *             "params": {},
                     *             "path": "/commandes",
                     *             "primary_key": null,
                     *             "records_path": null
                     *           }
                     *         ],
                     *         "headers": {},
                     *         "max_retries": 5,
                     *         "pagination": {
                     *           "cursor_param": "cursor",
                     *           "cursor_path": null,
                     *           "kind": "page_number",
                     *           "limit_param": "limit",
                     *           "max_pages": 10000,
                     *           "next_url_path": null,
                     *           "offset_param": "offset",
                     *           "page_param": "page",
                     *           "page_size": 3,
                     *           "size_param": "per_page",
                     *           "start_page": 1
                     *         },
                     *         "rate_limit_per_second": 5,
                     *         "timeout_seconds": 30
                     *       },
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "schedule": null,
                     *       "secrets_set": [
                     *         "token"
                     *       ],
                     *       "sources": [],
                     *       "type": "rest_api",
                     *       "updated_at": "2026-11-16T16:18:06.810124Z"
                     *     }
                     */
                    "application/json": components["schemas"]["ConnectionView"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    explore_connection_connections__connection_id__explore_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                connection_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "connection_id": "5fc30999ac9f40afb1a7099620220d12",
                     *       "schemas": [
                     *         "public",
                     *         "ventes"
                     *       ],
                     *       "tables": [
                     *         {
                     *           "columns": [
                     *             {
                     *               "forja_type": "int64",
                     *               "name": "id",
                     *               "nullable": false,
                     *               "type": "INTEGER"
                     *             },
                     *             {
                     *               "forja_type": "decimal128(10, 2)",
                     *               "name": "montant",
                     *               "nullable": true,
                     *               "type": "NUMERIC(10, 2)"
                     *             }
                     *           ],
                     *           "cursor_candidates": [
                     *             {
                     *               "column": "modifie_le",
                     *               "kind": "timestamp",
                     *               "reason": "Date de modification : chaque chargement reprend les lignes ajoutées ou modifiées depuis le précédent."
                     *             },
                     *             {
                     *               "column": "id",
                     *               "kind": "increasing_id",
                     *               "reason": "Identifiant croissant : seules les nouvelles lignes sont lues, les modifications ne sont pas reprises."
                     *             }
                     *           ],
                     *           "estimated_rows": 1284310,
                     *           "kind": "table",
                     *           "name": "commandes",
                     *           "primary_key": [
                     *             "id"
                     *           ],
                     *           "schema_name": "ventes",
                     *           "source_id": null,
                     *           "suggested_cursor": "modifie_le"
                     *         }
                     *       ],
                     *       "truncated": false
                     *     }
                     */
                    "application/json": components["schemas"]["DatabaseExploration"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    import_objects_connections__connection_id__import_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                connection_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ImportRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "feeds": [
                     *         {
                     *           "connection_id": "5fc30999ac9f40afb1a7099620220d12",
                     *           "created_at": "2026-11-16T16:18:06.955447Z",
                     *           "cursor_column": "updated_at",
                     *           "cursor_value": null,
                     *           "include_children": true,
                     *           "last_loaded_at": null,
                     *           "last_rows": null,
                     *           "lookback_minutes": 0,
                     *           "lookback_values": 0,
                     *           "mode": "incremental",
                     *           "name": "commandes",
                     *           "object": {
                     *             "child_path": [],
                     *             "endpoint": "commandes",
                     *             "schema_name": null,
                     *             "table": null
                     *           },
                     *           "source_id": "cf941a1c0c194712911cf904ba9a5864",
                     *           "updated_at": "2026-11-16T16:18:06.955447Z"
                     *         }
                     *       ],
                     *       "run": null
                     *     }
                     */
                    "application/json": components["schemas"]["ImportResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    load_connection_connections__connection_id__load_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                connection_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["LoadRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "attempts": 1,
                     *       "cancel_requested": false,
                     *       "created_at": "2026-11-16T16:18:07.056235Z",
                     *       "created_by": "7a1723dd00c74a45bfcd68c654300df5",
                     *       "error": null,
                     *       "finished_at": "2026-11-16T16:18:09.415165Z",
                     *       "id": "723de6c614c14b6a8e86a93ce53b2522",
                     *       "metrics": {
                     *         "dbt_tests": null,
                     *         "duplicates_removed": 0,
                     *         "duration_seconds": 2.31,
                     *         "exports": [],
                     *         "llm_calls": [],
                     *         "loads": [
                     *           {
                     *             "batches": 2,
                     *             "blocking_drift": false,
                     *             "cursor_value": "2025-01-15T08:00:00Z",
                     *             "duration_seconds": 1.278,
                     *             "mode": "incremental",
                     *             "object": "commandes",
                     *             "rows": 5,
                     *             "skipped": null,
                     *             "source_id": "cf941a1c0c194712911cf904ba9a5864",
                     *             "source_name": "commandes_2",
                     *             "version": 1
                     *           },
                     *           {
                     *             "batches": 2,
                     *             "blocking_drift": false,
                     *             "cursor_value": null,
                     *             "duration_seconds": 2.147,
                     *             "mode": "incremental",
                     *             "object": "commandes.lignes",
                     *             "rows": 6,
                     *             "skipped": null,
                     *             "source_id": "0cbbc386a7de479698bd679866e50061",
                     *             "source_name": "commandes__lignes",
                     *             "version": 1
                     *           }
                     *         ],
                     *         "models": [],
                     *         "profiled_sources": 0,
                     *         "relations_detected": 0,
                     *         "rows_loaded": 11,
                     *         "rows_read": 0,
                     *         "rows_rejected": 0,
                     *         "rows_valid": 0,
                     *         "serving_path": null,
                     *         "sources": [],
                     *         "unknown_member_rows": []
                     *       },
                     *       "params": {
                     *         "chain": false,
                     *         "connection_id": "5fc30999ac9f40afb1a7099620220d12",
                     *         "csv_delimiter": null,
                     *         "formats": [
                     *           "parquet",
                     *           "csv"
                     *         ],
                     *         "full_refresh": false,
                     *         "mart_request_id": null,
                     *         "schedule_id": null,
                     *         "source_ids": null,
                     *         "trigger": "manual",
                     *         "type": "load",
                     *         "upload_id": null,
                     *         "use_llm": false
                     *       },
                     *       "progress": {
                     *         "done": [
                     *           "cf941a1c0c194712911cf904ba9a5864"
                     *         ],
                     *         "failed": [],
                     *         "message": "commandes : 3 enregistrement(s), 1 page(s)",
                     *         "percent": 100,
                     *         "running": [],
                     *         "step": "extract",
                     *         "updated_at": "2026-11-16T16:18:09.406491Z"
                     *       },
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "result": {
                     *         "blocked": [],
                     *         "rows": 11,
                     *         "sources": [
                     *           "cf941a1c0c194712911cf904ba9a5864",
                     *           "0cbbc386a7de479698bd679866e50061"
                     *         ]
                     *       },
                     *       "started_at": "2026-11-16T16:18:07.082654Z",
                     *       "status": "succeeded",
                     *       "type": "load"
                     *     }
                     */
                    "application/json": components["schemas"]["Job"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_connection_schedule_connections__connection_id__schedule_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                connection_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "created_at": "2026-11-16T16:18:09.689265Z",
                     *       "created_by": "7a1723dd00c74a45bfcd68c654300df5",
                     *       "description": "Tous les jours à 06:00",
                     *       "enabled": true,
                     *       "id": "4982712266ed4d338f9558a32ff1b36c",
                     *       "last_job_id": null,
                     *       "last_run_at": null,
                     *       "last_status": null,
                     *       "next_run_at": "2026-11-17T05:00:00Z",
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "spec": {
                     *         "cron": null,
                     *         "hour": 6,
                     *         "kind": "daily",
                     *         "minute": 0,
                     *         "weekdays": [
                     *           0
                     *         ]
                     *       },
                     *       "target_id": "5fc30999ac9f40afb1a7099620220d12",
                     *       "target_type": "connection",
                     *       "text": "tous les jours à 6 h",
                     *       "timezone": "Europe/Paris",
                     *       "updated_at": "2026-11-16T16:18:09.689265Z"
                     *     }
                     */
                    "application/json": components["schemas"]["Schedule"] | null;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    set_connection_schedule_connections__connection_id__schedule_put: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                connection_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ScheduleUpdate"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "created_at": "2026-11-16T16:18:09.689265Z",
                     *       "created_by": "7a1723dd00c74a45bfcd68c654300df5",
                     *       "description": "Tous les jours à 06:00",
                     *       "enabled": true,
                     *       "id": "4982712266ed4d338f9558a32ff1b36c",
                     *       "last_job_id": null,
                     *       "last_run_at": null,
                     *       "last_status": null,
                     *       "next_run_at": "2026-11-17T05:00:00Z",
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "spec": {
                     *         "cron": null,
                     *         "hour": 6,
                     *         "kind": "daily",
                     *         "minute": 0,
                     *         "weekdays": [
                     *           0
                     *         ]
                     *       },
                     *       "target_id": "5fc30999ac9f40afb1a7099620220d12",
                     *       "target_type": "connection",
                     *       "text": "tous les jours à 6 h",
                     *       "timezone": "Europe/Paris",
                     *       "updated_at": "2026-11-16T16:18:09.689265Z"
                     *     }
                     */
                    "application/json": components["schemas"]["Schedule"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    delete_connection_schedule_connections__connection_id__schedule_delete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                connection_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    test_connection_connections__connection_id__test_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                connection_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "duration_ms": 137,
                     *       "message": "L'API répond (200).",
                     *       "ok": true,
                     *       "read_only": null,
                     *       "server_version": null,
                     *       "tested_at": "2026-11-16T16:18:06.710254Z"
                     *     }
                     */
                    "application/json": components["schemas"]["ConnectionTest"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    events_events_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/event-stream": unknown;
                };
            };
        };
    };
    health_health_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "auth_mode": "multi",
                     *       "max_upload_mb": 10240,
                     *       "status": "ok",
                     *       "upload_chunk_mb": 8,
                     *       "version": "0.1.0"
                     *     }
                     */
                    "application/json": components["schemas"]["HealthResponse"];
                };
            };
        };
    };
    get_mart_request_mart_requests__mart_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                mart_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "approved_at": null,
                     *       "approved_by": null,
                     *       "approved_by_email": null,
                     *       "bindings": {
                     *         "vente": "metric:montant"
                     *       },
                     *       "created_at": "2026-11-16T16:17:48.643577Z",
                     *       "destination": null,
                     *       "exports": [],
                     *       "id": "534d050df9004467ac65bd7c4c0306c5",
                     *       "iterations": [
                     *         {
                     *           "answer": null,
                     *           "clarification": {
                     *             "options": [
                     *               {
                     *                 "detail": "Mesure",
                     *                 "label": "Chiffre d'affaires",
                     *                 "ref": "metric:montant"
                     *               },
                     *               {
                     *                 "detail": "Mesure · en unités",
                     *                 "label": "Quantité vendue",
                     *                 "ref": "metric:quantite"
                     *               }
                     *             ],
                     *             "question": "Que voulez-vous dire par « ventes » ?",
                     *             "term": "ventes"
                     *           },
                     *           "context_tokens": 234,
                     *           "created_at": "2026-11-16T16:17:48.643577Z",
                     *           "effective": "Les ventes par produit en 2024",
                     *           "error": null,
                     *           "instruction": "Les ventes par produit en 2024",
                     *           "job_id": "2ac473f4126143708be58e75105a5f93",
                     *           "kind": "question",
                     *           "llm": null,
                     *           "option_counts": [
                     *             {
                     *               "format": "currency",
                     *               "unit": "",
                     *               "value": 4994.8
                     *             },
                     *             {
                     *               "format": "integer",
                     *               "unit": "unités",
                     *               "value": 182
                     *             }
                     *           ],
                     *           "path": "parser",
                     *           "preview": null,
                     *           "proposed": null,
                     *           "refines": false,
                     *           "refusal": null,
                     *           "selected": [
                     *             "metric:montant",
                     *             "metric:quantite"
                     *           ],
                     *           "spec": null,
                     *           "sql": null,
                     *           "status": "clarification",
                     *           "summary": null,
                     *           "summary_parts": [],
                     *           "version": 1
                     *         },
                     *         {
                     *           "answer": null,
                     *           "clarification": null,
                     *           "context_tokens": 234,
                     *           "created_at": "2026-11-16T16:17:49.222806Z",
                     *           "effective": "Les ventes par produit en 2024",
                     *           "error": null,
                     *           "instruction": "Chiffre d'affaires",
                     *           "job_id": "7b74333304bd44c1b3b2e3dcfcb7f60b",
                     *           "kind": "answer",
                     *           "llm": null,
                     *           "option_counts": [],
                     *           "path": "parser",
                     *           "preview": {
                     *             "columns": [
                     *               {
                     *                 "additivity": null,
                     *                 "detail": "",
                     *                 "format": null,
                     *                 "kind": "axis",
                     *                 "label": "Produit",
                     *                 "name": "libelle",
                     *                 "pii": null,
                     *                 "ref": "attribute:produit.libelle",
                     *                 "unit": null
                     *               },
                     *               {
                     *                 "additivity": "additive",
                     *                 "detail": "Chiffre d'affaires cumulé sur la période (montant, devise non précisée).",
                     *                 "format": "currency",
                     *                 "kind": "metric",
                     *                 "label": "Chiffre d'affaires",
                     *                 "name": "montant",
                     *                 "pii": null,
                     *                 "ref": "metric:montant",
                     *                 "unit": null
                     *               }
                     *             ],
                     *             "controls": [
                     *               {
                     *                 "code": "reconciliation",
                     *                 "details": {
                     *                   "fact_total": 4994.8,
                     *                   "mart_total": 4994.8,
                     *                   "metric": "montant"
                     *                 },
                     *                 "message": "Chiffre d'affaires : total du data mart 4 994.80 = total du fait fct_ventes sur le même périmètre.",
                     *                 "status": "ok"
                     *               },
                     *               {
                     *                 "code": "unknown_member",
                     *                 "details": {
                     *                   "dimension": "produit",
                     *                   "rows": 1,
                     *                   "share": 0.0127
                     *                 },
                     *                 "message": "1 ligne(s) du fait sur 79 (1.3%) rattachée(s) au membre inconnu de produit : elles apparaissent sous « Inconnu » ou une valeur vide.",
                     *                 "status": "warning"
                     *               }
                     *             ],
                     *             "insight": {
                     *               "alt": "Barres de chiffre d'affaires par produit en 2024, triées, 12 produits.",
                     *               "axis": "libelle",
                     *               "axis_label": "Produit",
                     *               "details": [
                     *                 "Les trois premiers : Plaid tricoté, Théière en fonte, Jardinière."
                     *               ],
                     *               "format": "currency",
                     *               "metric": "montant",
                     *               "metric_label": "Chiffre d'affaires",
                     *               "others": 0,
                     *               "points": [
                     *                 {
                     *                   "label": "Plaid tricoté",
                     *                   "value": 1377.7
                     *                 },
                     *                 {
                     *                   "label": "Théière en fonte",
                     *                   "value": 630
                     *                 }
                     *               ],
                     *               "ranking": [],
                     *               "sentence": "Chiffre d'affaires en 2024 : 4 994,80 € au total sur 12 produits. Plaid tricoté arrive en tête avec 1 377,70 € (28 %). Les trois premiers en font 51 %.",
                     *               "series": [],
                     *               "total": 4994.8,
                     *               "unit": null,
                     *               "visual": "bars"
                     *             },
                     *             "pseudonymized": [],
                     *             "row_count": 12,
                     *             "rows": [
                     *               {
                     *                 "libelle": "Plaid tricoté",
                     *                 "montant": 1377.7
                     *               },
                     *               {
                     *                 "libelle": "Théière en fonte",
                     *                 "montant": 630
                     *               }
                     *             ]
                     *           },
                     *           "proposed": null,
                     *           "refines": false,
                     *           "refusal": null,
                     *           "selected": [
                     *             "metric:montant",
                     *             "metric:quantite"
                     *           ],
                     *           "spec": {
                     *             "axes": [
                     *               "produit.libelle"
                     *             ],
                     *             "filters": [],
                     *             "limit": null,
                     *             "metrics": [
                     *               "montant"
                     *             ],
                     *             "name": "chiffre_d_affaires_par_produit_2024",
                     *             "order_by": [],
                     *             "period": {
                     *               "end": "2024-12-31",
                     *               "label": "2024",
                     *               "start": "2024-01-01"
                     *             },
                     *             "time_dimension": "date_commande",
                     *             "time_grain": null
                     *           },
                     *           "sql": "with base as (\n\n    select\n        produit.libelle as libelle,\n        produit.produit_key as _key_libelle,\n        produit.categorie as _place_libelle,\n        f.montant as _m_montant\n    from \"fct_ventes\" as f\n    left join \"dim_produit\" as produit\n        on produit.produit_key = f.produit_key\n    left join \"dim_date\" as date_commande\n        on date_commande.date_key = f.date_commande_key\n    …",
                     *           "status": "previewed",
                     *           "summary": "Chiffre d'affaires par produit, en 2024 (date de commande).",
                     *           "summary_parts": [
                     *             {
                     *               "term": {
                     *                 "current": 0,
                     *                 "index": 0,
                     *                 "kind": "metric",
                     *                 "options": [
                     *                   "Chiffre d'affaires",
                     *                   "Quantité vendue"
                     *                 ],
                     *                 "question": "Quelle mesure ?"
                     *               },
                     *               "text": "Chiffre d'affaires"
                     *             },
                     *             {
                     *               "term": null,
                     *               "text": " "
                     *             }
                     *           ],
                     *           "version": 2
                     *         }
                     *       ],
                     *       "model_columns": [],
                     *       "model_sql": null,
                     *       "model_summary": null,
                     *       "owner_email": "analyste@demo.forja.local",
                     *       "owner_id": "81b75f55a5eb48578949d60caacf078c",
                     *       "owner_unmasked": false,
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "publish_error": null,
                     *       "publish_job_id": null,
                     *       "published_at": null,
                     *       "published_name": null,
                     *       "published_table_id": null,
                     *       "question": "Les ventes par produit en 2024",
                     *       "rejected_by": null,
                     *       "rejection_reason": null,
                     *       "semantic_version": 3,
                     *       "status": "previewed",
                     *       "updated_at": "2026-11-16T16:17:51.370473Z",
                     *       "validated_at": null
                     *     }
                     */
                    "application/json": components["schemas"]["MartRequest"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    answer_mart_request_mart_requests__mart_id__answer_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                mart_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ClarificationAnswer"];
            };
        };
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "mart_request": {
                     *         "approved_at": null,
                     *         "approved_by": null,
                     *         "approved_by_email": null,
                     *         "bindings": {
                     *           "vente": "metric:montant"
                     *         },
                     *         "created_at": "2026-11-16T16:17:48.643577Z",
                     *         "destination": null,
                     *         "exports": [],
                     *         "id": "534d050df9004467ac65bd7c4c0306c5",
                     *         "iterations": [
                     *           {
                     *             "answer": null,
                     *             "clarification": {
                     *               "options": [
                     *                 {
                     *                   "detail": "Mesure",
                     *                   "label": "Chiffre d'affaires",
                     *                   "ref": "metric:montant"
                     *                 },
                     *                 {
                     *                   "detail": "Mesure · en unités",
                     *                   "label": "Quantité vendue",
                     *                   "ref": "metric:quantite"
                     *                 }
                     *               ],
                     *               "question": "Que voulez-vous dire par « ventes » ?",
                     *               "term": "ventes"
                     *             },
                     *             "context_tokens": 234,
                     *             "created_at": "2026-11-16T16:17:48.643577Z",
                     *             "effective": "Les ventes par produit en 2024",
                     *             "error": null,
                     *             "instruction": "Les ventes par produit en 2024",
                     *             "job_id": "2ac473f4126143708be58e75105a5f93",
                     *             "kind": "question",
                     *             "llm": null,
                     *             "option_counts": [
                     *               {
                     *                 "format": "currency",
                     *                 "unit": "",
                     *                 "value": 4994.8
                     *               },
                     *               {
                     *                 "format": "integer",
                     *                 "unit": "unités",
                     *                 "value": 182
                     *               }
                     *             ],
                     *             "path": "parser",
                     *             "preview": null,
                     *             "proposed": null,
                     *             "refines": false,
                     *             "refusal": null,
                     *             "selected": [
                     *               "metric:montant",
                     *               "metric:quantite"
                     *             ],
                     *             "spec": null,
                     *             "sql": null,
                     *             "status": "clarification",
                     *             "summary": null,
                     *             "summary_parts": [],
                     *             "version": 1
                     *           },
                     *           {
                     *             "answer": null,
                     *             "clarification": null,
                     *             "context_tokens": 234,
                     *             "created_at": "2026-11-16T16:17:49.222806Z",
                     *             "effective": "Les ventes par produit en 2024",
                     *             "error": null,
                     *             "instruction": "Chiffre d'affaires",
                     *             "job_id": "7b74333304bd44c1b3b2e3dcfcb7f60b",
                     *             "kind": "answer",
                     *             "llm": null,
                     *             "option_counts": [],
                     *             "path": "parser",
                     *             "preview": {
                     *               "columns": [
                     *                 {
                     *                   "additivity": null,
                     *                   "detail": "",
                     *                   "format": null,
                     *                   "kind": "axis",
                     *                   "label": "Produit",
                     *                   "name": "libelle",
                     *                   "pii": null,
                     *                   "ref": "attribute:produit.libelle",
                     *                   "unit": null
                     *                 },
                     *                 {
                     *                   "additivity": "additive",
                     *                   "detail": "Chiffre d'affaires cumulé sur la période (montant, devise non précisée).",
                     *                   "format": "currency",
                     *                   "kind": "metric",
                     *                   "label": "Chiffre d'affaires",
                     *                   "name": "montant",
                     *                   "pii": null,
                     *                   "ref": "metric:montant",
                     *                   "unit": null
                     *                 }
                     *               ],
                     *               "controls": [
                     *                 {
                     *                   "code": "reconciliation",
                     *                   "details": {
                     *                     "fact_total": 4994.8,
                     *                     "mart_total": 4994.8,
                     *                     "metric": "montant"
                     *                   },
                     *                   "message": "Chiffre d'affaires : total du data mart 4 994.80 = total du fait fct_ventes sur le même périmètre.",
                     *                   "status": "ok"
                     *                 },
                     *                 {
                     *                   "code": "unknown_member",
                     *                   "details": {
                     *                     "dimension": "produit",
                     *                     "rows": 1,
                     *                     "share": 0.0127
                     *                   },
                     *                   "message": "1 ligne(s) du fait sur 79 (1.3%) rattachée(s) au membre inconnu de produit : elles apparaissent sous « Inconnu » ou une valeur vide.",
                     *                   "status": "warning"
                     *                 }
                     *               ],
                     *               "insight": {
                     *                 "alt": "Barres de chiffre d'affaires par produit en 2024, triées, 12 produits.",
                     *                 "axis": "libelle",
                     *                 "axis_label": "Produit",
                     *                 "details": [
                     *                   "Les trois premiers : Plaid tricoté, Théière en fonte, Jardinière."
                     *                 ],
                     *                 "format": "currency",
                     *                 "metric": "montant",
                     *                 "metric_label": "Chiffre d'affaires",
                     *                 "others": 0,
                     *                 "points": [
                     *                   {
                     *                     "label": "Plaid tricoté",
                     *                     "value": 1377.7
                     *                   },
                     *                   {
                     *                     "label": "Théière en fonte",
                     *                     "value": 630
                     *                   }
                     *                 ],
                     *                 "ranking": [],
                     *                 "sentence": "Chiffre d'affaires en 2024 : 4 994,80 € au total sur 12 produits. Plaid tricoté arrive en tête avec 1 377,70 € (28 %). Les trois premiers en font 51 %.",
                     *                 "series": [],
                     *                 "total": 4994.8,
                     *                 "unit": null,
                     *                 "visual": "bars"
                     *               },
                     *               "pseudonymized": [],
                     *               "row_count": 12,
                     *               "rows": [
                     *                 {
                     *                   "libelle": "Plaid tricoté",
                     *                   "montant": 1377.7
                     *                 },
                     *                 {
                     *                   "libelle": "Théière en fonte",
                     *                   "montant": 630
                     *                 }
                     *               ]
                     *             },
                     *             "proposed": null,
                     *             "refines": false,
                     *             "refusal": null,
                     *             "selected": [
                     *               "metric:montant",
                     *               "metric:quantite"
                     *             ],
                     *             "spec": {
                     *               "axes": [
                     *                 "produit.libelle"
                     *               ],
                     *               "filters": [],
                     *               "limit": null,
                     *               "metrics": [
                     *                 "montant"
                     *               ],
                     *               "name": "chiffre_d_affaires_par_produit_2024",
                     *               "order_by": [],
                     *               "period": {
                     *                 "end": "2024-12-31",
                     *                 "label": "2024",
                     *                 "start": "2024-01-01"
                     *               },
                     *               "time_dimension": "date_commande",
                     *               "time_grain": null
                     *             },
                     *             "sql": "with base as (\n\n    select\n        produit.libelle as libelle,\n        produit.produit_key as _key_libelle,\n        produit.categorie as _place_libelle,\n        f.montant as _m_montant\n    from \"fct_ventes\" as f\n    left join \"dim_produit\" as produit\n        on produit.produit_key = f.produit_key\n    left join \"dim_date\" as date_commande\n        on date_commande.date_key = f.date_commande_key\n    …",
                     *             "status": "previewed",
                     *             "summary": "Chiffre d'affaires par produit, en 2024 (date de commande).",
                     *             "summary_parts": [
                     *               {
                     *                 "term": {
                     *                   "current": 0,
                     *                   "index": 0,
                     *                   "kind": "metric",
                     *                   "options": [
                     *                     "Chiffre d'affaires",
                     *                     "Quantité vendue"
                     *                   ],
                     *                   "question": "Quelle mesure ?"
                     *                 },
                     *                 "text": "Chiffre d'affaires"
                     *               },
                     *               {
                     *                 "term": null,
                     *                 "text": " "
                     *               }
                     *             ],
                     *             "version": 2
                     *           }
                     *         ],
                     *         "model_columns": [],
                     *         "model_sql": null,
                     *         "model_summary": null,
                     *         "owner_email": "analyste@demo.forja.local",
                     *         "owner_id": "81b75f55a5eb48578949d60caacf078c",
                     *         "owner_unmasked": false,
                     *         "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *         "publish_error": null,
                     *         "publish_job_id": null,
                     *         "published_at": null,
                     *         "published_name": null,
                     *         "published_table_id": null,
                     *         "question": "Les ventes par produit en 2024",
                     *         "rejected_by": null,
                     *         "rejection_reason": null,
                     *         "semantic_version": 3,
                     *         "status": "previewed",
                     *         "updated_at": "2026-11-16T16:17:49.788704Z",
                     *         "validated_at": null
                     *       },
                     *       "run": {
                     *         "attempts": 0,
                     *         "cancel_requested": false,
                     *         "created_at": "2026-11-16T16:17:49.225296Z",
                     *         "created_by": "81b75f55a5eb48578949d60caacf078c",
                     *         "error": null,
                     *         "finished_at": null,
                     *         "id": "7b74333304bd44c1b3b2e3dcfcb7f60b",
                     *         "metrics": null,
                     *         "params": {
                     *           "chain": false,
                     *           "connection_id": null,
                     *           "csv_delimiter": null,
                     *           "formats": [
                     *             "parquet",
                     *             "csv"
                     *           ],
                     *           "full_refresh": false,
                     *           "mart_request_id": "534d050df9004467ac65bd7c4c0306c5",
                     *           "schedule_id": null,
                     *           "source_ids": null,
                     *           "trigger": "manual",
                     *           "type": "mart_request",
                     *           "upload_id": null,
                     *           "use_llm": false
                     *         },
                     *         "progress": null,
                     *         "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *         "result": null,
                     *         "started_at": null,
                     *         "status": "queued",
                     *         "type": "mart_request"
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["MartRequestRun"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    approve_mart_request_mart_requests__mart_id__approve_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                mart_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "mart_request": {
                     *         "approved_at": "2026-11-16T16:17:51.754096Z",
                     *         "approved_by": "7a1723dd00c74a45bfcd68c654300df5",
                     *         "approved_by_email": "ingenieur@demo.forja.local",
                     *         "bindings": {
                     *           "vente": "metric:montant"
                     *         },
                     *         "created_at": "2026-11-16T16:17:48.643577Z",
                     *         "destination": "powerbi",
                     *         "exports": [
                     *           {
                     *             "format": "parquet",
                     *             "path": "e14c1bf236b74a0fb46565e86398681d/exports/mart_quantite_vendue_par_produit_t1_2024.parquet",
                     *             "rows": 10,
                     *             "table": "mart_quantite_vendue_par_produit_t1_2024"
                     *           },
                     *           {
                     *             "format": "csv",
                     *             "path": "e14c1bf236b74a0fb46565e86398681d/exports/mart_quantite_vendue_par_produit_t1_2024.csv",
                     *             "rows": 10,
                     *             "table": "mart_quantite_vendue_par_produit_t1_2024"
                     *           }
                     *         ],
                     *         "id": "534d050df9004467ac65bd7c4c0306c5",
                     *         "iterations": [
                     *           {
                     *             "answer": null,
                     *             "clarification": {
                     *               "options": [
                     *                 {
                     *                   "detail": "Mesure",
                     *                   "label": "Chiffre d'affaires",
                     *                   "ref": "metric:montant"
                     *                 },
                     *                 {
                     *                   "detail": "Mesure · en unités",
                     *                   "label": "Quantité vendue",
                     *                   "ref": "metric:quantite"
                     *                 }
                     *               ],
                     *               "question": "Que voulez-vous dire par « ventes » ?",
                     *               "term": "ventes"
                     *             },
                     *             "context_tokens": 234,
                     *             "created_at": "2026-11-16T16:17:48.643577Z",
                     *             "effective": "Les ventes par produit en 2024",
                     *             "error": null,
                     *             "instruction": "Les ventes par produit en 2024",
                     *             "job_id": "2ac473f4126143708be58e75105a5f93",
                     *             "kind": "question",
                     *             "llm": null,
                     *             "option_counts": [
                     *               {
                     *                 "format": "currency",
                     *                 "unit": "",
                     *                 "value": 4994.8
                     *               },
                     *               {
                     *                 "format": "integer",
                     *                 "unit": "unités",
                     *                 "value": 182
                     *               }
                     *             ],
                     *             "path": "parser",
                     *             "preview": null,
                     *             "proposed": null,
                     *             "refines": false,
                     *             "refusal": null,
                     *             "selected": [
                     *               "metric:montant",
                     *               "metric:quantite"
                     *             ],
                     *             "spec": null,
                     *             "sql": null,
                     *             "status": "clarification",
                     *             "summary": null,
                     *             "summary_parts": [],
                     *             "version": 1
                     *           },
                     *           {
                     *             "answer": null,
                     *             "clarification": null,
                     *             "context_tokens": 234,
                     *             "created_at": "2026-11-16T16:17:49.222806Z",
                     *             "effective": "Les ventes par produit en 2024",
                     *             "error": null,
                     *             "instruction": "Chiffre d'affaires",
                     *             "job_id": "7b74333304bd44c1b3b2e3dcfcb7f60b",
                     *             "kind": "answer",
                     *             "llm": null,
                     *             "option_counts": [],
                     *             "path": "parser",
                     *             "preview": {
                     *               "columns": [
                     *                 {
                     *                   "additivity": null,
                     *                   "detail": "",
                     *                   "format": null,
                     *                   "kind": "axis",
                     *                   "label": "Produit",
                     *                   "name": "libelle",
                     *                   "pii": null,
                     *                   "ref": "attribute:produit.libelle",
                     *                   "unit": null
                     *                 },
                     *                 {
                     *                   "additivity": "additive",
                     *                   "detail": "Chiffre d'affaires cumulé sur la période (montant, devise non précisée).",
                     *                   "format": "currency",
                     *                   "kind": "metric",
                     *                   "label": "Chiffre d'affaires",
                     *                   "name": "montant",
                     *                   "pii": null,
                     *                   "ref": "metric:montant",
                     *                   "unit": null
                     *                 }
                     *               ],
                     *               "controls": [
                     *                 {
                     *                   "code": "reconciliation",
                     *                   "details": {
                     *                     "fact_total": 4994.8,
                     *                     "mart_total": 4994.8,
                     *                     "metric": "montant"
                     *                   },
                     *                   "message": "Chiffre d'affaires : total du data mart 4 994.80 = total du fait fct_ventes sur le même périmètre.",
                     *                   "status": "ok"
                     *                 },
                     *                 {
                     *                   "code": "unknown_member",
                     *                   "details": {
                     *                     "dimension": "produit",
                     *                     "rows": 1,
                     *                     "share": 0.0127
                     *                   },
                     *                   "message": "1 ligne(s) du fait sur 79 (1.3%) rattachée(s) au membre inconnu de produit : elles apparaissent sous « Inconnu » ou une valeur vide.",
                     *                   "status": "warning"
                     *                 }
                     *               ],
                     *               "insight": {
                     *                 "alt": "Barres de chiffre d'affaires par produit en 2024, triées, 12 produits.",
                     *                 "axis": "libelle",
                     *                 "axis_label": "Produit",
                     *                 "details": [
                     *                   "Les trois premiers : Plaid tricoté, Théière en fonte, Jardinière."
                     *                 ],
                     *                 "format": "currency",
                     *                 "metric": "montant",
                     *                 "metric_label": "Chiffre d'affaires",
                     *                 "others": 0,
                     *                 "points": [
                     *                   {
                     *                     "label": "Plaid tricoté",
                     *                     "value": 1377.7
                     *                   },
                     *                   {
                     *                     "label": "Théière en fonte",
                     *                     "value": 630
                     *                   }
                     *                 ],
                     *                 "ranking": [],
                     *                 "sentence": "Chiffre d'affaires en 2024 : 4 994,80 € au total sur 12 produits. Plaid tricoté arrive en tête avec 1 377,70 € (28 %). Les trois premiers en font 51 %.",
                     *                 "series": [],
                     *                 "total": 4994.8,
                     *                 "unit": null,
                     *                 "visual": "bars"
                     *               },
                     *               "pseudonymized": [],
                     *               "row_count": 12,
                     *               "rows": [
                     *                 {
                     *                   "libelle": "Plaid tricoté",
                     *                   "montant": 1377.7
                     *                 },
                     *                 {
                     *                   "libelle": "Théière en fonte",
                     *                   "montant": 630
                     *                 }
                     *               ]
                     *             },
                     *             "proposed": null,
                     *             "refines": false,
                     *             "refusal": null,
                     *             "selected": [
                     *               "metric:montant",
                     *               "metric:quantite"
                     *             ],
                     *             "spec": {
                     *               "axes": [
                     *                 "produit.libelle"
                     *               ],
                     *               "filters": [],
                     *               "limit": null,
                     *               "metrics": [
                     *                 "montant"
                     *               ],
                     *               "name": "chiffre_d_affaires_par_produit_2024",
                     *               "order_by": [],
                     *               "period": {
                     *                 "end": "2024-12-31",
                     *                 "label": "2024",
                     *                 "start": "2024-01-01"
                     *               },
                     *               "time_dimension": "date_commande",
                     *               "time_grain": null
                     *             },
                     *             "sql": "with base as (\n\n    select\n        produit.libelle as libelle,\n        produit.produit_key as _key_libelle,\n        produit.categorie as _place_libelle,\n        f.montant as _m_montant\n    from \"fct_ventes\" as f\n    left join \"dim_produit\" as produit\n        on produit.produit_key = f.produit_key\n    left join \"dim_date\" as date_commande\n        on date_commande.date_key = f.date_commande_key\n    …",
                     *             "status": "previewed",
                     *             "summary": "Chiffre d'affaires par produit, en 2024 (date de commande).",
                     *             "summary_parts": [
                     *               {
                     *                 "term": {
                     *                   "current": 0,
                     *                   "index": 0,
                     *                   "kind": "metric",
                     *                   "options": [
                     *                     "Chiffre d'affaires",
                     *                     "Quantité vendue"
                     *                   ],
                     *                   "question": "Quelle mesure ?"
                     *                 },
                     *                 "text": "Chiffre d'affaires"
                     *               },
                     *               {
                     *                 "term": null,
                     *                 "text": " "
                     *               }
                     *             ],
                     *             "version": 2
                     *           }
                     *         ],
                     *         "model_columns": [
                     *           {
                     *             "additivity": null,
                     *             "detail": "",
                     *             "format": null,
                     *             "kind": "axis",
                     *             "label": "Produit",
                     *             "name": "libelle",
                     *             "pii": null,
                     *             "ref": "attribute:produit.libelle",
                     *             "unit": null
                     *           },
                     *           {
                     *             "additivity": "additive",
                     *             "detail": "Nombre d'unités (quantité vendue) sur la période.",
                     *             "format": "integer",
                     *             "kind": "metric",
                     *             "label": "Quantité vendue",
                     *             "name": "quantite",
                     *             "pii": null,
                     *             "ref": "metric:quantite",
                     *             "unit": "unités"
                     *           }
                     *         ],
                     *         "model_sql": "-- Data mart requested by analyste@demo.forja.local: Les ventes par produit en 2024\n-- Quantité vendue par produit, sur T1 2024 (date de commande).\n-- Generated by Forja from mart request 534d050df9004467ac65bd7c4c0306c5 v4.\n-- Do not edit: this file is regenerated on each build.\n\n{{ config(materialized='table') }}\n\nwith base as (\n\n    select\n        produit.libelle as libelle,\n        produit.pro…",
                     *         "model_summary": "Quantité vendue par produit, sur T1 2024 (date de commande).",
                     *         "owner_email": "analyste@demo.forja.local",
                     *         "owner_id": "81b75f55a5eb48578949d60caacf078c",
                     *         "owner_unmasked": false,
                     *         "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *         "publish_error": null,
                     *         "publish_job_id": "447e302f669d4d95a0eaef546d5cd689",
                     *         "published_at": "2026-11-16T16:18:04.384475Z",
                     *         "published_name": "mart_quantite_vendue_par_produit_t1_2024",
                     *         "published_table_id": "ac2d656eb6a04569b5f83bf08ec015a6",
                     *         "question": "Les ventes par produit en 2024",
                     *         "rejected_by": null,
                     *         "rejection_reason": null,
                     *         "semantic_version": 3,
                     *         "status": "published",
                     *         "updated_at": "2026-11-16T16:18:04.384475Z",
                     *         "validated_at": "2026-11-16T16:17:51.641722Z"
                     *       },
                     *       "run": {
                     *         "attempts": 0,
                     *         "cancel_requested": false,
                     *         "created_at": "2026-11-16T16:17:51.796574Z",
                     *         "created_by": "7a1723dd00c74a45bfcd68c654300df5",
                     *         "error": null,
                     *         "finished_at": null,
                     *         "id": "447e302f669d4d95a0eaef546d5cd689",
                     *         "metrics": null,
                     *         "params": {
                     *           "chain": false,
                     *           "connection_id": null,
                     *           "csv_delimiter": null,
                     *           "formats": [
                     *             "parquet",
                     *             "csv"
                     *           ],
                     *           "full_refresh": false,
                     *           "mart_request_id": "534d050df9004467ac65bd7c4c0306c5",
                     *           "schedule_id": null,
                     *           "source_ids": null,
                     *           "trigger": "manual",
                     *           "type": "publish_mart",
                     *           "upload_id": null,
                     *           "use_llm": false
                     *         },
                     *         "progress": null,
                     *         "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *         "result": null,
                     *         "started_at": null,
                     *         "status": "queued",
                     *         "type": "publish_mart"
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["MartRequestRun"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    correct_mart_request_mart_requests__mart_id__correct_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                mart_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["TermCorrection"];
            };
        };
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "mart_request": {
                     *         "approved_at": null,
                     *         "approved_by": null,
                     *         "approved_by_email": null,
                     *         "bindings": {
                     *           "vente": "metric:montant"
                     *         },
                     *         "created_at": "2026-11-16T16:17:48.643577Z",
                     *         "destination": null,
                     *         "exports": [],
                     *         "id": "534d050df9004467ac65bd7c4c0306c5",
                     *         "iterations": [
                     *           {
                     *             "answer": null,
                     *             "clarification": {
                     *               "options": [
                     *                 {
                     *                   "detail": "Mesure",
                     *                   "label": "Chiffre d'affaires",
                     *                   "ref": "metric:montant"
                     *                 },
                     *                 {
                     *                   "detail": "Mesure · en unités",
                     *                   "label": "Quantité vendue",
                     *                   "ref": "metric:quantite"
                     *                 }
                     *               ],
                     *               "question": "Que voulez-vous dire par « ventes » ?",
                     *               "term": "ventes"
                     *             },
                     *             "context_tokens": 234,
                     *             "created_at": "2026-11-16T16:17:48.643577Z",
                     *             "effective": "Les ventes par produit en 2024",
                     *             "error": null,
                     *             "instruction": "Les ventes par produit en 2024",
                     *             "job_id": "2ac473f4126143708be58e75105a5f93",
                     *             "kind": "question",
                     *             "llm": null,
                     *             "option_counts": [
                     *               {
                     *                 "format": "currency",
                     *                 "unit": "",
                     *                 "value": 4994.8
                     *               },
                     *               {
                     *                 "format": "integer",
                     *                 "unit": "unités",
                     *                 "value": 182
                     *               }
                     *             ],
                     *             "path": "parser",
                     *             "preview": null,
                     *             "proposed": null,
                     *             "refines": false,
                     *             "refusal": null,
                     *             "selected": [
                     *               "metric:montant",
                     *               "metric:quantite"
                     *             ],
                     *             "spec": null,
                     *             "sql": null,
                     *             "status": "clarification",
                     *             "summary": null,
                     *             "summary_parts": [],
                     *             "version": 1
                     *           },
                     *           {
                     *             "answer": null,
                     *             "clarification": null,
                     *             "context_tokens": 234,
                     *             "created_at": "2026-11-16T16:17:49.222806Z",
                     *             "effective": "Les ventes par produit en 2024",
                     *             "error": null,
                     *             "instruction": "Chiffre d'affaires",
                     *             "job_id": "7b74333304bd44c1b3b2e3dcfcb7f60b",
                     *             "kind": "answer",
                     *             "llm": null,
                     *             "option_counts": [],
                     *             "path": "parser",
                     *             "preview": {
                     *               "columns": [
                     *                 {
                     *                   "additivity": null,
                     *                   "detail": "",
                     *                   "format": null,
                     *                   "kind": "axis",
                     *                   "label": "Produit",
                     *                   "name": "libelle",
                     *                   "pii": null,
                     *                   "ref": "attribute:produit.libelle",
                     *                   "unit": null
                     *                 },
                     *                 {
                     *                   "additivity": "additive",
                     *                   "detail": "Chiffre d'affaires cumulé sur la période (montant, devise non précisée).",
                     *                   "format": "currency",
                     *                   "kind": "metric",
                     *                   "label": "Chiffre d'affaires",
                     *                   "name": "montant",
                     *                   "pii": null,
                     *                   "ref": "metric:montant",
                     *                   "unit": null
                     *                 }
                     *               ],
                     *               "controls": [
                     *                 {
                     *                   "code": "reconciliation",
                     *                   "details": {
                     *                     "fact_total": 4994.8,
                     *                     "mart_total": 4994.8,
                     *                     "metric": "montant"
                     *                   },
                     *                   "message": "Chiffre d'affaires : total du data mart 4 994.80 = total du fait fct_ventes sur le même périmètre.",
                     *                   "status": "ok"
                     *                 },
                     *                 {
                     *                   "code": "unknown_member",
                     *                   "details": {
                     *                     "dimension": "produit",
                     *                     "rows": 1,
                     *                     "share": 0.0127
                     *                   },
                     *                   "message": "1 ligne(s) du fait sur 79 (1.3%) rattachée(s) au membre inconnu de produit : elles apparaissent sous « Inconnu » ou une valeur vide.",
                     *                   "status": "warning"
                     *                 }
                     *               ],
                     *               "insight": {
                     *                 "alt": "Barres de chiffre d'affaires par produit en 2024, triées, 12 produits.",
                     *                 "axis": "libelle",
                     *                 "axis_label": "Produit",
                     *                 "details": [
                     *                   "Les trois premiers : Plaid tricoté, Théière en fonte, Jardinière."
                     *                 ],
                     *                 "format": "currency",
                     *                 "metric": "montant",
                     *                 "metric_label": "Chiffre d'affaires",
                     *                 "others": 0,
                     *                 "points": [
                     *                   {
                     *                     "label": "Plaid tricoté",
                     *                     "value": 1377.7
                     *                   },
                     *                   {
                     *                     "label": "Théière en fonte",
                     *                     "value": 630
                     *                   }
                     *                 ],
                     *                 "ranking": [],
                     *                 "sentence": "Chiffre d'affaires en 2024 : 4 994,80 € au total sur 12 produits. Plaid tricoté arrive en tête avec 1 377,70 € (28 %). Les trois premiers en font 51 %.",
                     *                 "series": [],
                     *                 "total": 4994.8,
                     *                 "unit": null,
                     *                 "visual": "bars"
                     *               },
                     *               "pseudonymized": [],
                     *               "row_count": 12,
                     *               "rows": [
                     *                 {
                     *                   "libelle": "Plaid tricoté",
                     *                   "montant": 1377.7
                     *                 },
                     *                 {
                     *                   "libelle": "Théière en fonte",
                     *                   "montant": 630
                     *                 }
                     *               ]
                     *             },
                     *             "proposed": null,
                     *             "refines": false,
                     *             "refusal": null,
                     *             "selected": [
                     *               "metric:montant",
                     *               "metric:quantite"
                     *             ],
                     *             "spec": {
                     *               "axes": [
                     *                 "produit.libelle"
                     *               ],
                     *               "filters": [],
                     *               "limit": null,
                     *               "metrics": [
                     *                 "montant"
                     *               ],
                     *               "name": "chiffre_d_affaires_par_produit_2024",
                     *               "order_by": [],
                     *               "period": {
                     *                 "end": "2024-12-31",
                     *                 "label": "2024",
                     *                 "start": "2024-01-01"
                     *               },
                     *               "time_dimension": "date_commande",
                     *               "time_grain": null
                     *             },
                     *             "sql": "with base as (\n\n    select\n        produit.libelle as libelle,\n        produit.produit_key as _key_libelle,\n        produit.categorie as _place_libelle,\n        f.montant as _m_montant\n    from \"fct_ventes\" as f\n    left join \"dim_produit\" as produit\n        on produit.produit_key = f.produit_key\n    left join \"dim_date\" as date_commande\n        on date_commande.date_key = f.date_commande_key\n    …",
                     *             "status": "previewed",
                     *             "summary": "Chiffre d'affaires par produit, en 2024 (date de commande).",
                     *             "summary_parts": [
                     *               {
                     *                 "term": {
                     *                   "current": 0,
                     *                   "index": 0,
                     *                   "kind": "metric",
                     *                   "options": [
                     *                     "Chiffre d'affaires",
                     *                     "Quantité vendue"
                     *                   ],
                     *                   "question": "Quelle mesure ?"
                     *                 },
                     *                 "text": "Chiffre d'affaires"
                     *               },
                     *               {
                     *                 "term": null,
                     *                 "text": " "
                     *               }
                     *             ],
                     *             "version": 2
                     *           }
                     *         ],
                     *         "model_columns": [],
                     *         "model_sql": null,
                     *         "model_summary": null,
                     *         "owner_email": "analyste@demo.forja.local",
                     *         "owner_id": "81b75f55a5eb48578949d60caacf078c",
                     *         "owner_unmasked": false,
                     *         "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *         "publish_error": null,
                     *         "publish_job_id": null,
                     *         "published_at": null,
                     *         "published_name": null,
                     *         "published_table_id": null,
                     *         "question": "Les ventes par produit en 2024",
                     *         "rejected_by": null,
                     *         "rejection_reason": null,
                     *         "semantic_version": 3,
                     *         "status": "previewed",
                     *         "updated_at": "2026-11-16T16:17:51.370473Z",
                     *         "validated_at": null
                     *       },
                     *       "run": {
                     *         "attempts": 0,
                     *         "cancel_requested": false,
                     *         "created_at": "2026-11-16T16:17:50.914947Z",
                     *         "created_by": "81b75f55a5eb48578949d60caacf078c",
                     *         "error": null,
                     *         "finished_at": null,
                     *         "id": "668f863fef364caa86bc488736279464",
                     *         "metrics": null,
                     *         "params": {
                     *           "chain": false,
                     *           "connection_id": null,
                     *           "csv_delimiter": null,
                     *           "formats": [
                     *             "parquet",
                     *             "csv"
                     *           ],
                     *           "full_refresh": false,
                     *           "mart_request_id": "534d050df9004467ac65bd7c4c0306c5",
                     *           "schedule_id": null,
                     *           "source_ids": null,
                     *           "trigger": "manual",
                     *           "type": "mart_request",
                     *           "upload_id": null,
                     *           "use_llm": false
                     *         },
                     *         "progress": null,
                     *         "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *         "result": null,
                     *         "started_at": null,
                     *         "status": "queued",
                     *         "type": "mart_request"
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["MartRequestRun"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    refine_mart_request_mart_requests__mart_id__refine_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                mart_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["MartRefinement"];
            };
        };
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "mart_request": {
                     *         "approved_at": null,
                     *         "approved_by": null,
                     *         "approved_by_email": null,
                     *         "bindings": {
                     *           "vente": "metric:montant"
                     *         },
                     *         "created_at": "2026-11-16T16:17:48.643577Z",
                     *         "destination": null,
                     *         "exports": [],
                     *         "id": "534d050df9004467ac65bd7c4c0306c5",
                     *         "iterations": [
                     *           {
                     *             "answer": null,
                     *             "clarification": {
                     *               "options": [
                     *                 {
                     *                   "detail": "Mesure",
                     *                   "label": "Chiffre d'affaires",
                     *                   "ref": "metric:montant"
                     *                 },
                     *                 {
                     *                   "detail": "Mesure · en unités",
                     *                   "label": "Quantité vendue",
                     *                   "ref": "metric:quantite"
                     *                 }
                     *               ],
                     *               "question": "Que voulez-vous dire par « ventes » ?",
                     *               "term": "ventes"
                     *             },
                     *             "context_tokens": 234,
                     *             "created_at": "2026-11-16T16:17:48.643577Z",
                     *             "effective": "Les ventes par produit en 2024",
                     *             "error": null,
                     *             "instruction": "Les ventes par produit en 2024",
                     *             "job_id": "2ac473f4126143708be58e75105a5f93",
                     *             "kind": "question",
                     *             "llm": null,
                     *             "option_counts": [
                     *               {
                     *                 "format": "currency",
                     *                 "unit": "",
                     *                 "value": 4994.8
                     *               },
                     *               {
                     *                 "format": "integer",
                     *                 "unit": "unités",
                     *                 "value": 182
                     *               }
                     *             ],
                     *             "path": "parser",
                     *             "preview": null,
                     *             "proposed": null,
                     *             "refines": false,
                     *             "refusal": null,
                     *             "selected": [
                     *               "metric:montant",
                     *               "metric:quantite"
                     *             ],
                     *             "spec": null,
                     *             "sql": null,
                     *             "status": "clarification",
                     *             "summary": null,
                     *             "summary_parts": [],
                     *             "version": 1
                     *           },
                     *           {
                     *             "answer": null,
                     *             "clarification": null,
                     *             "context_tokens": 234,
                     *             "created_at": "2026-11-16T16:17:49.222806Z",
                     *             "effective": "Les ventes par produit en 2024",
                     *             "error": null,
                     *             "instruction": "Chiffre d'affaires",
                     *             "job_id": "7b74333304bd44c1b3b2e3dcfcb7f60b",
                     *             "kind": "answer",
                     *             "llm": null,
                     *             "option_counts": [],
                     *             "path": "parser",
                     *             "preview": {
                     *               "columns": [
                     *                 {
                     *                   "additivity": null,
                     *                   "detail": "",
                     *                   "format": null,
                     *                   "kind": "axis",
                     *                   "label": "Produit",
                     *                   "name": "libelle",
                     *                   "pii": null,
                     *                   "ref": "attribute:produit.libelle",
                     *                   "unit": null
                     *                 },
                     *                 {
                     *                   "additivity": "additive",
                     *                   "detail": "Chiffre d'affaires cumulé sur la période (montant, devise non précisée).",
                     *                   "format": "currency",
                     *                   "kind": "metric",
                     *                   "label": "Chiffre d'affaires",
                     *                   "name": "montant",
                     *                   "pii": null,
                     *                   "ref": "metric:montant",
                     *                   "unit": null
                     *                 }
                     *               ],
                     *               "controls": [
                     *                 {
                     *                   "code": "reconciliation",
                     *                   "details": {
                     *                     "fact_total": 4994.8,
                     *                     "mart_total": 4994.8,
                     *                     "metric": "montant"
                     *                   },
                     *                   "message": "Chiffre d'affaires : total du data mart 4 994.80 = total du fait fct_ventes sur le même périmètre.",
                     *                   "status": "ok"
                     *                 },
                     *                 {
                     *                   "code": "unknown_member",
                     *                   "details": {
                     *                     "dimension": "produit",
                     *                     "rows": 1,
                     *                     "share": 0.0127
                     *                   },
                     *                   "message": "1 ligne(s) du fait sur 79 (1.3%) rattachée(s) au membre inconnu de produit : elles apparaissent sous « Inconnu » ou une valeur vide.",
                     *                   "status": "warning"
                     *                 }
                     *               ],
                     *               "insight": {
                     *                 "alt": "Barres de chiffre d'affaires par produit en 2024, triées, 12 produits.",
                     *                 "axis": "libelle",
                     *                 "axis_label": "Produit",
                     *                 "details": [
                     *                   "Les trois premiers : Plaid tricoté, Théière en fonte, Jardinière."
                     *                 ],
                     *                 "format": "currency",
                     *                 "metric": "montant",
                     *                 "metric_label": "Chiffre d'affaires",
                     *                 "others": 0,
                     *                 "points": [
                     *                   {
                     *                     "label": "Plaid tricoté",
                     *                     "value": 1377.7
                     *                   },
                     *                   {
                     *                     "label": "Théière en fonte",
                     *                     "value": 630
                     *                   }
                     *                 ],
                     *                 "ranking": [],
                     *                 "sentence": "Chiffre d'affaires en 2024 : 4 994,80 € au total sur 12 produits. Plaid tricoté arrive en tête avec 1 377,70 € (28 %). Les trois premiers en font 51 %.",
                     *                 "series": [],
                     *                 "total": 4994.8,
                     *                 "unit": null,
                     *                 "visual": "bars"
                     *               },
                     *               "pseudonymized": [],
                     *               "row_count": 12,
                     *               "rows": [
                     *                 {
                     *                   "libelle": "Plaid tricoté",
                     *                   "montant": 1377.7
                     *                 },
                     *                 {
                     *                   "libelle": "Théière en fonte",
                     *                   "montant": 630
                     *                 }
                     *               ]
                     *             },
                     *             "proposed": null,
                     *             "refines": false,
                     *             "refusal": null,
                     *             "selected": [
                     *               "metric:montant",
                     *               "metric:quantite"
                     *             ],
                     *             "spec": {
                     *               "axes": [
                     *                 "produit.libelle"
                     *               ],
                     *               "filters": [],
                     *               "limit": null,
                     *               "metrics": [
                     *                 "montant"
                     *               ],
                     *               "name": "chiffre_d_affaires_par_produit_2024",
                     *               "order_by": [],
                     *               "period": {
                     *                 "end": "2024-12-31",
                     *                 "label": "2024",
                     *                 "start": "2024-01-01"
                     *               },
                     *               "time_dimension": "date_commande",
                     *               "time_grain": null
                     *             },
                     *             "sql": "with base as (\n\n    select\n        produit.libelle as libelle,\n        produit.produit_key as _key_libelle,\n        produit.categorie as _place_libelle,\n        f.montant as _m_montant\n    from \"fct_ventes\" as f\n    left join \"dim_produit\" as produit\n        on produit.produit_key = f.produit_key\n    left join \"dim_date\" as date_commande\n        on date_commande.date_key = f.date_commande_key\n    …",
                     *             "status": "previewed",
                     *             "summary": "Chiffre d'affaires par produit, en 2024 (date de commande).",
                     *             "summary_parts": [
                     *               {
                     *                 "term": {
                     *                   "current": 0,
                     *                   "index": 0,
                     *                   "kind": "metric",
                     *                   "options": [
                     *                     "Chiffre d'affaires",
                     *                     "Quantité vendue"
                     *                   ],
                     *                   "question": "Quelle mesure ?"
                     *                 },
                     *                 "text": "Chiffre d'affaires"
                     *               },
                     *               {
                     *                 "term": null,
                     *                 "text": " "
                     *               }
                     *             ],
                     *             "version": 2
                     *           }
                     *         ],
                     *         "model_columns": [],
                     *         "model_sql": null,
                     *         "model_summary": null,
                     *         "owner_email": "analyste@demo.forja.local",
                     *         "owner_id": "81b75f55a5eb48578949d60caacf078c",
                     *         "owner_unmasked": false,
                     *         "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *         "publish_error": null,
                     *         "publish_job_id": null,
                     *         "published_at": null,
                     *         "published_name": null,
                     *         "published_table_id": null,
                     *         "question": "Les ventes par produit en 2024",
                     *         "rejected_by": null,
                     *         "rejection_reason": null,
                     *         "semantic_version": 3,
                     *         "status": "previewed",
                     *         "updated_at": "2026-11-16T16:17:50.549930Z",
                     *         "validated_at": null
                     *       },
                     *       "run": {
                     *         "attempts": 0,
                     *         "cancel_requested": false,
                     *         "created_at": "2026-11-16T16:17:49.945959Z",
                     *         "created_by": "81b75f55a5eb48578949d60caacf078c",
                     *         "error": null,
                     *         "finished_at": null,
                     *         "id": "5a0a6d383864442c82c822aafe408a51",
                     *         "metrics": null,
                     *         "params": {
                     *           "chain": false,
                     *           "connection_id": null,
                     *           "csv_delimiter": null,
                     *           "formats": [
                     *             "parquet",
                     *             "csv"
                     *           ],
                     *           "full_refresh": false,
                     *           "mart_request_id": "534d050df9004467ac65bd7c4c0306c5",
                     *           "schedule_id": null,
                     *           "source_ids": null,
                     *           "trigger": "manual",
                     *           "type": "mart_request",
                     *           "upload_id": null,
                     *           "use_llm": false
                     *         },
                     *         "progress": null,
                     *         "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *         "result": null,
                     *         "started_at": null,
                     *         "status": "queued",
                     *         "type": "mart_request"
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["MartRequestRun"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    reject_mart_request_mart_requests__mart_id__reject_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                mart_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["MartRejection"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "approved_at": null,
                     *       "approved_by": null,
                     *       "approved_by_email": null,
                     *       "bindings": {},
                     *       "created_at": "2026-11-16T16:18:04.555475Z",
                     *       "destination": null,
                     *       "exports": [],
                     *       "id": "16b74fff9b924ec39790c9bd38e3ff29",
                     *       "iterations": [
                     *         {
                     *           "answer": null,
                     *           "clarification": null,
                     *           "context_tokens": 220,
                     *           "created_at": "2026-11-16T16:18:04.555475Z",
                     *           "effective": "Panier moyen par segment",
                     *           "error": null,
                     *           "instruction": "Panier moyen par segment",
                     *           "job_id": "0540ad352e654ecdad8e2147f57fdc41",
                     *           "kind": "question",
                     *           "llm": null,
                     *           "option_counts": [],
                     *           "path": "parser",
                     *           "preview": {
                     *             "columns": [
                     *               {
                     *                 "additivity": null,
                     *                 "detail": "Client",
                     *                 "format": null,
                     *                 "kind": "axis",
                     *                 "label": "Segment",
                     *                 "name": "segment",
                     *                 "pii": null,
                     *                 "ref": "attribute:client.segment",
                     *                 "unit": null
                     *               },
                     *               {
                     *                 "additivity": "non_additive",
                     *                 "detail": "Chiffre d'affaires divisé par le nombre de commandes",
                     *                 "format": "currency",
                     *                 "kind": "metric",
                     *                 "label": "Panier moyen",
                     *                 "name": "panier_moyen",
                     *                 "pii": null,
                     *                 "ref": "metric:panier_moyen",
                     *                 "unit": null
                     *               }
                     *             ],
                     *             "controls": [
                     *               {
                     *                 "code": "reconciliation",
                     *                 "details": {
                     *                   "metric": "panier_moyen"
                     *                 },
                     *                 "message": "Panier moyen n'est pas additive (sum(montant) / count_distinct(id_commande)) : son total ne se compare pas ligne à ligne, il est recalculé à chaque niveau.",
                     *                 "status": "info"
                     *               },
                     *               {
                     *                 "code": "unknown_member",
                     *                 "details": {
                     *                   "dimension": "client",
                     *                   "rows": 4,
                     *                   "share": 0.0506
                     *                 },
                     *                 "message": "4 ligne(s) du fait sur 79 (5.1%) rattachée(s) au membre inconnu de client : elles apparaissent sous « Inconnu » ou une valeur vide.",
                     *                 "status": "warning"
                     *               }
                     *             ],
                     *             "insight": {
                     *               "alt": "Barres de panier moyen par segment, triées, 3 segments.",
                     *               "axis": "segment",
                     *               "axis_label": "Segment",
                     *               "details": [
                     *                 "Sur 3 segments."
                     *               ],
                     *               "format": "currency",
                     *               "metric": "panier_moyen",
                     *               "metric_label": "Panier moyen",
                     *               "others": 0,
                     *               "points": [
                     *                 {
                     *                   "label": "professionnel",
                     *                   "value": 136.12
                     *                 },
                     *                 {
                     *                   "label": "particulier",
                     *                   "value": 125.24
                     *                 }
                     *               ],
                     *               "ranking": [],
                     *               "sentence": "Panier moyen : professionnel arrive en tête avec 136,12 €.",
                     *               "series": [],
                     *               "total": null,
                     *               "unit": null,
                     *               "visual": "bars"
                     *             },
                     *             "pseudonymized": [],
                     *             "row_count": 3,
                     *             "rows": [
                     *               {
                     *                 "panier_moyen": 136.12,
                     *                 "segment": "professionnel"
                     *               },
                     *               {
                     *                 "panier_moyen": 125.24,
                     *                 "segment": "particulier"
                     *               }
                     *             ]
                     *           },
                     *           "proposed": null,
                     *           "refines": false,
                     *           "refusal": null,
                     *           "selected": [
                     *             "metric:panier_moyen",
                     *             "metric:montant"
                     *           ],
                     *           "spec": {
                     *             "axes": [
                     *               "client.segment"
                     *             ],
                     *             "filters": [],
                     *             "limit": null,
                     *             "metrics": [
                     *               "panier_moyen"
                     *             ],
                     *             "name": "panier_moyen_par_segment",
                     *             "order_by": [],
                     *             "period": null,
                     *             "time_dimension": null,
                     *             "time_grain": null
                     *           },
                     *           "sql": "with base as (\n\n    select\n        client.segment as segment,\n        f.montant as _m_montant,\n        f.id_commande as _m_nb_commandes\n    from \"fct_ventes\" as f\n    left join \"dim_client\" as client\n        on client.client_key = f.client_key\n\n)\n\nselect\n    segment,\n    round(cast(sum(_m_montant) as double) / nullif(count(distinct _m_nb_commandes), 0), 2) as panier_moyen\nfrom base\ngroup by segmen…",
                     *           "status": "previewed",
                     *           "summary": "Panier moyen par segment.",
                     *           "summary_parts": [
                     *             {
                     *               "term": {
                     *                 "current": 0,
                     *                 "index": 0,
                     *                 "kind": "metric",
                     *                 "options": [
                     *                   "Panier moyen",
                     *                   "Quantité vendue"
                     *                 ],
                     *                 "question": "Quelle mesure ?"
                     *               },
                     *               "text": "Panier moyen"
                     *             },
                     *             {
                     *               "term": null,
                     *               "text": " "
                     *             }
                     *           ],
                     *           "version": 1
                     *         }
                     *       ],
                     *       "model_columns": [],
                     *       "model_sql": null,
                     *       "model_summary": null,
                     *       "owner_email": "analyste@demo.forja.local",
                     *       "owner_id": "81b75f55a5eb48578949d60caacf078c",
                     *       "owner_unmasked": false,
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "publish_error": null,
                     *       "publish_job_id": null,
                     *       "published_at": null,
                     *       "published_name": null,
                     *       "published_table_id": null,
                     *       "question": "Panier moyen par segment",
                     *       "rejected_by": "81b75f55a5eb48578949d60caacf078c",
                     *       "rejection_reason": "doublon",
                     *       "semantic_version": 3,
                     *       "status": "rejected",
                     *       "updated_at": "2026-11-16T16:18:05.325943Z",
                     *       "validated_at": null
                     *     }
                     */
                    "application/json": components["schemas"]["MartRequest"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    validate_mart_request_mart_requests__mart_id__validate_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                mart_id: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["MartValidation"] | null;
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "mart_request": {
                     *         "approved_at": null,
                     *         "approved_by": null,
                     *         "approved_by_email": null,
                     *         "bindings": {
                     *           "vente": "metric:montant"
                     *         },
                     *         "created_at": "2026-11-16T16:17:48.643577Z",
                     *         "destination": "powerbi",
                     *         "exports": [],
                     *         "id": "534d050df9004467ac65bd7c4c0306c5",
                     *         "iterations": [
                     *           {
                     *             "answer": null,
                     *             "clarification": {
                     *               "options": [
                     *                 {
                     *                   "detail": "Mesure",
                     *                   "label": "Chiffre d'affaires",
                     *                   "ref": "metric:montant"
                     *                 },
                     *                 {
                     *                   "detail": "Mesure · en unités",
                     *                   "label": "Quantité vendue",
                     *                   "ref": "metric:quantite"
                     *                 }
                     *               ],
                     *               "question": "Que voulez-vous dire par « ventes » ?",
                     *               "term": "ventes"
                     *             },
                     *             "context_tokens": 234,
                     *             "created_at": "2026-11-16T16:17:48.643577Z",
                     *             "effective": "Les ventes par produit en 2024",
                     *             "error": null,
                     *             "instruction": "Les ventes par produit en 2024",
                     *             "job_id": "2ac473f4126143708be58e75105a5f93",
                     *             "kind": "question",
                     *             "llm": null,
                     *             "option_counts": [
                     *               {
                     *                 "format": "currency",
                     *                 "unit": "",
                     *                 "value": 4994.8
                     *               },
                     *               {
                     *                 "format": "integer",
                     *                 "unit": "unités",
                     *                 "value": 182
                     *               }
                     *             ],
                     *             "path": "parser",
                     *             "preview": null,
                     *             "proposed": null,
                     *             "refines": false,
                     *             "refusal": null,
                     *             "selected": [
                     *               "metric:montant",
                     *               "metric:quantite"
                     *             ],
                     *             "spec": null,
                     *             "sql": null,
                     *             "status": "clarification",
                     *             "summary": null,
                     *             "summary_parts": [],
                     *             "version": 1
                     *           },
                     *           {
                     *             "answer": null,
                     *             "clarification": null,
                     *             "context_tokens": 234,
                     *             "created_at": "2026-11-16T16:17:49.222806Z",
                     *             "effective": "Les ventes par produit en 2024",
                     *             "error": null,
                     *             "instruction": "Chiffre d'affaires",
                     *             "job_id": "7b74333304bd44c1b3b2e3dcfcb7f60b",
                     *             "kind": "answer",
                     *             "llm": null,
                     *             "option_counts": [],
                     *             "path": "parser",
                     *             "preview": {
                     *               "columns": [
                     *                 {
                     *                   "additivity": null,
                     *                   "detail": "",
                     *                   "format": null,
                     *                   "kind": "axis",
                     *                   "label": "Produit",
                     *                   "name": "libelle",
                     *                   "pii": null,
                     *                   "ref": "attribute:produit.libelle",
                     *                   "unit": null
                     *                 },
                     *                 {
                     *                   "additivity": "additive",
                     *                   "detail": "Chiffre d'affaires cumulé sur la période (montant, devise non précisée).",
                     *                   "format": "currency",
                     *                   "kind": "metric",
                     *                   "label": "Chiffre d'affaires",
                     *                   "name": "montant",
                     *                   "pii": null,
                     *                   "ref": "metric:montant",
                     *                   "unit": null
                     *                 }
                     *               ],
                     *               "controls": [
                     *                 {
                     *                   "code": "reconciliation",
                     *                   "details": {
                     *                     "fact_total": 4994.8,
                     *                     "mart_total": 4994.8,
                     *                     "metric": "montant"
                     *                   },
                     *                   "message": "Chiffre d'affaires : total du data mart 4 994.80 = total du fait fct_ventes sur le même périmètre.",
                     *                   "status": "ok"
                     *                 },
                     *                 {
                     *                   "code": "unknown_member",
                     *                   "details": {
                     *                     "dimension": "produit",
                     *                     "rows": 1,
                     *                     "share": 0.0127
                     *                   },
                     *                   "message": "1 ligne(s) du fait sur 79 (1.3%) rattachée(s) au membre inconnu de produit : elles apparaissent sous « Inconnu » ou une valeur vide.",
                     *                   "status": "warning"
                     *                 }
                     *               ],
                     *               "insight": {
                     *                 "alt": "Barres de chiffre d'affaires par produit en 2024, triées, 12 produits.",
                     *                 "axis": "libelle",
                     *                 "axis_label": "Produit",
                     *                 "details": [
                     *                   "Les trois premiers : Plaid tricoté, Théière en fonte, Jardinière."
                     *                 ],
                     *                 "format": "currency",
                     *                 "metric": "montant",
                     *                 "metric_label": "Chiffre d'affaires",
                     *                 "others": 0,
                     *                 "points": [
                     *                   {
                     *                     "label": "Plaid tricoté",
                     *                     "value": 1377.7
                     *                   },
                     *                   {
                     *                     "label": "Théière en fonte",
                     *                     "value": 630
                     *                   }
                     *                 ],
                     *                 "ranking": [],
                     *                 "sentence": "Chiffre d'affaires en 2024 : 4 994,80 € au total sur 12 produits. Plaid tricoté arrive en tête avec 1 377,70 € (28 %). Les trois premiers en font 51 %.",
                     *                 "series": [],
                     *                 "total": 4994.8,
                     *                 "unit": null,
                     *                 "visual": "bars"
                     *               },
                     *               "pseudonymized": [],
                     *               "row_count": 12,
                     *               "rows": [
                     *                 {
                     *                   "libelle": "Plaid tricoté",
                     *                   "montant": 1377.7
                     *                 },
                     *                 {
                     *                   "libelle": "Théière en fonte",
                     *                   "montant": 630
                     *                 }
                     *               ]
                     *             },
                     *             "proposed": null,
                     *             "refines": false,
                     *             "refusal": null,
                     *             "selected": [
                     *               "metric:montant",
                     *               "metric:quantite"
                     *             ],
                     *             "spec": {
                     *               "axes": [
                     *                 "produit.libelle"
                     *               ],
                     *               "filters": [],
                     *               "limit": null,
                     *               "metrics": [
                     *                 "montant"
                     *               ],
                     *               "name": "chiffre_d_affaires_par_produit_2024",
                     *               "order_by": [],
                     *               "period": {
                     *                 "end": "2024-12-31",
                     *                 "label": "2024",
                     *                 "start": "2024-01-01"
                     *               },
                     *               "time_dimension": "date_commande",
                     *               "time_grain": null
                     *             },
                     *             "sql": "with base as (\n\n    select\n        produit.libelle as libelle,\n        produit.produit_key as _key_libelle,\n        produit.categorie as _place_libelle,\n        f.montant as _m_montant\n    from \"fct_ventes\" as f\n    left join \"dim_produit\" as produit\n        on produit.produit_key = f.produit_key\n    left join \"dim_date\" as date_commande\n        on date_commande.date_key = f.date_commande_key\n    …",
                     *             "status": "previewed",
                     *             "summary": "Chiffre d'affaires par produit, en 2024 (date de commande).",
                     *             "summary_parts": [
                     *               {
                     *                 "term": {
                     *                   "current": 0,
                     *                   "index": 0,
                     *                   "kind": "metric",
                     *                   "options": [
                     *                     "Chiffre d'affaires",
                     *                     "Quantité vendue"
                     *                   ],
                     *                   "question": "Quelle mesure ?"
                     *                 },
                     *                 "text": "Chiffre d'affaires"
                     *               },
                     *               {
                     *                 "term": null,
                     *                 "text": " "
                     *               }
                     *             ],
                     *             "version": 2
                     *           }
                     *         ],
                     *         "model_columns": [],
                     *         "model_sql": null,
                     *         "model_summary": null,
                     *         "owner_email": "analyste@demo.forja.local",
                     *         "owner_id": "81b75f55a5eb48578949d60caacf078c",
                     *         "owner_unmasked": false,
                     *         "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *         "publish_error": null,
                     *         "publish_job_id": null,
                     *         "published_at": null,
                     *         "published_name": null,
                     *         "published_table_id": null,
                     *         "question": "Les ventes par produit en 2024",
                     *         "rejected_by": null,
                     *         "rejection_reason": null,
                     *         "semantic_version": 3,
                     *         "status": "validated",
                     *         "updated_at": "2026-11-16T16:17:51.370473Z",
                     *         "validated_at": "2026-11-16T16:17:51.641722Z"
                     *       },
                     *       "run": null
                     *     }
                     */
                    "application/json": components["schemas"]["MartRequestRun"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_notifications_notifications_get: {
        parameters: {
            query?: {
                limit?: number;
                offset?: number;
                unread_only?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "items": [
                     *         {
                     *           "action": {
                     *             "label": "Ouvrir",
                     *             "target_id": "16b74fff9b924ec39790c9bd38e3ff29",
                     *             "target_type": "mart"
                     *           },
                     *           "created_at": "2026-11-16T16:18:05.358680Z",
                     *           "detail": "doublon",
                     *           "id": "49b20afec2394d9f8f11d30e21fc6307",
                     *           "kind": "mart_rejected",
                     *           "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *           "read_at": null,
                     *           "title": "Data mart rejeté",
                     *           "user_id": "81b75f55a5eb48578949d60caacf078c"
                     *         },
                     *         {
                     *           "action": {
                     *             "label": "Vérifier",
                     *             "target_id": "16b74fff9b924ec39790c9bd38e3ff29",
                     *             "target_type": "mart"
                     *           },
                     *           "created_at": "2026-11-16T16:18:05.225255Z",
                     *           "detail": "Panier moyen par segment.",
                     *           "id": "2163390ad6674873a2bd82e1eef6e971",
                     *           "kind": "ai_job_done",
                     *           "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *           "read_at": null,
                     *           "title": "Aperçu prêt à vérifier",
                     *           "user_id": "81b75f55a5eb48578949d60caacf078c"
                     *         }
                     *       ],
                     *       "limit": 2,
                     *       "offset": 0,
                     *       "total": 12,
                     *       "unread": 12
                     *     }
                     */
                    "application/json": components["schemas"]["NotificationPage"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    read_notifications_notifications_read_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ReadRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "marked": 12,
                     *       "unread": 0
                     *     }
                     */
                    "application/json": components["schemas"]["ReadResult"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_projects_projects_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example [
                     *       {
                     *         "architecture": "medallion",
                     *         "created_at": "2026-11-16T16:16:33.125378Z",
                     *         "description": "Boutique en ligne fictive (données générées)",
                     *         "id": "e14c1bf236b74a0fb46565e86398681d",
                     *         "name": "Démo e-commerce"
                     *       },
                     *       {
                     *         "architecture": "medallion",
                     *         "created_at": "2026-11-16T16:17:34.509866Z",
                     *         "description": null,
                     *         "id": "f848594abc9d433cb0a505fd18c2a498",
                     *         "name": "Finance"
                     *       }
                     *     ]
                     */
                    "application/json": components["schemas"]["Project"][];
                };
            };
        };
    };
    create_project_projects_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ProjectCreate"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "architecture": "medallion",
                     *       "created_at": "2026-11-16T16:17:34.509866Z",
                     *       "description": null,
                     *       "id": "f848594abc9d433cb0a505fd18c2a498",
                     *       "name": "Finance"
                     *     }
                     */
                    "application/json": components["schemas"]["Project"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    agent_overview_projects__project_id__agent_overview_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "data_updated_at": "2026-11-16T16:17:07.164213Z",
                     *       "gold_run_id": "b9dbc7bad49742cf83d5cd9ecfe41c41",
                     *       "semantic_version": 3,
                     *       "suggestions": [
                     *         "Chiffre d'affaires par mois en 2024",
                     *         "Chiffre d'affaires par produit"
                     *       ]
                     *     }
                     */
                    "application/json": components["schemas"]["AgentOverview"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    project_audit_projects__project_id__audit_get: {
        parameters: {
            query?: {
                action?: string | null;
                limit?: number;
                object_type?: string | null;
                offset?: number;
                since?: string | null;
                /** @description Words found in the entry */
                text?: string | null;
                /** @description An email, or « système » */
                user?: string | null;
            };
            header?: never;
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "facets": {
                     *         "actions": [
                     *           "agent.request",
                     *           "mart.publish"
                     *         ],
                     *         "objects": [
                     *           "mart_request",
                     *           "connection"
                     *         ],
                     *         "users": [
                     *           "ingenieur@demo.forja.local",
                     *           "analyste@demo.forja.local"
                     *         ]
                     *       },
                     *       "items": [
                     *         {
                     *           "action": "source.upload",
                     *           "at": "2026-11-16T16:18:11.393303Z",
                     *           "details": {
                     *             "filename": "codes.csv",
                     *             "run_id": "e6b784b8997a45cbbd050f64c4c330ba",
                     *             "size": 33
                     *           },
                     *           "id": "c7bf49b2821345d293d19bb5ecdbe30c",
                     *           "object_id": "d68d797a14b14b65b77c80fda2d6c913",
                     *           "object_type": "upload",
                     *           "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *           "user_email": "ingenieur@demo.forja.local",
                     *           "user_id": "7a1723dd00c74a45bfcd68c654300df5"
                     *         },
                     *         {
                     *           "action": "connection.delete",
                     *           "at": "2026-11-16T16:18:10.294892Z",
                     *           "details": {
                     *             "detached_sources": []
                     *           },
                     *           "id": "421ddc41353f423f97b203efa23c7b65",
                     *           "object_id": "9ecabfa75d2b4f50a673706114061878",
                     *           "object_type": "connection",
                     *           "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *           "user_email": "ingenieur@demo.forja.local",
                     *           "user_id": "7a1723dd00c74a45bfcd68c654300df5"
                     *         }
                     *       ],
                     *       "limit": 2,
                     *       "offset": 0,
                     *       "total": 59
                     *     }
                     */
                    "application/json": components["schemas"]["AuditPage"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_connections_projects__project_id__connections_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example [
                     *       {
                     *         "active_run": null,
                     *         "created_at": "2026-11-16T16:18:06.335563Z",
                     *         "created_by": "7a1723dd00c74a45bfcd68c654300df5",
                     *         "id": "5fc30999ac9f40afb1a7099620220d12",
                     *         "last_loaded_at": "2026-11-16T16:18:09.372703Z",
                     *         "last_test": null,
                     *         "name": "Boutique en ligne (API)",
                     *         "params": {
                     *           "auth": {
                     *             "client_id": null,
                     *             "key_in": "header",
                     *             "key_name": null,
                     *             "kind": "bearer",
                     *             "scope": null,
                     *             "token_url": null,
                     *             "username": null
                     *           },
                     *           "backoff_seconds": 1,
                     *           "base_url": "http://127.0.0.1:58505/v1",
                     *           "endpoints": [
                     *             {
                     *               "incremental": {
                     *                 "cursor_field": "updated_at",
                     *                 "initial_value": null,
                     *                 "lookback_minutes": 0,
                     *                 "lookback_values": 0,
                     *                 "param": "depuis"
                     *               },
                     *               "name": "commandes",
                     *               "params": {},
                     *               "path": "/commandes",
                     *               "primary_key": null,
                     *               "records_path": null
                     *             }
                     *           ],
                     *           "headers": {},
                     *           "max_retries": 5,
                     *           "pagination": {
                     *             "cursor_param": "cursor",
                     *             "cursor_path": null,
                     *             "kind": "page_number",
                     *             "limit_param": "limit",
                     *             "max_pages": 10000,
                     *             "next_url_path": null,
                     *             "offset_param": "offset",
                     *             "page_param": "page",
                     *             "page_size": 3,
                     *             "size_param": "per_page",
                     *             "start_page": 1
                     *           },
                     *           "rate_limit_per_second": 5,
                     *           "timeout_seconds": 30
                     *         },
                     *         "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *         "schedule": null,
                     *         "secrets_set": [
                     *           "token"
                     *         ],
                     *         "sources": [
                     *           {
                     *             "cursor_column": "updated_at",
                     *             "last_loaded_at": "2026-11-16T16:18:08.503971Z",
                     *             "last_rows": 5,
                     *             "loaded": true,
                     *             "mode": "incremental",
                     *             "object": "commandes",
                     *             "source_id": "cf941a1c0c194712911cf904ba9a5864",
                     *             "source_name": "commandes_2"
                     *           },
                     *           {
                     *             "cursor_column": null,
                     *             "last_loaded_at": "2026-11-16T16:18:09.372703Z",
                     *             "last_rows": 6,
                     *             "loaded": true,
                     *             "mode": "incremental",
                     *             "object": "commandes.lignes",
                     *             "source_id": "0cbbc386a7de479698bd679866e50061",
                     *             "source_name": "commandes__lignes"
                     *           }
                     *         ],
                     *         "type": "rest_api",
                     *         "updated_at": "2026-11-16T16:18:06.810124Z"
                     *       }
                     *     ]
                     */
                    "application/json": components["schemas"]["ConnectionView"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_connection_projects__project_id__connections_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ConnectionCreate"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "active_run": null,
                     *       "created_at": "2026-11-16T16:18:10.093915Z",
                     *       "created_by": "7a1723dd00c74a45bfcd68c654300df5",
                     *       "id": "9ecabfa75d2b4f50a673706114061878",
                     *       "last_loaded_at": null,
                     *       "last_test": null,
                     *       "name": "Essai",
                     *       "params": {
                     *         "auth": {
                     *           "client_id": null,
                     *           "key_in": "header",
                     *           "key_name": null,
                     *           "kind": "bearer",
                     *           "scope": null,
                     *           "token_url": null,
                     *           "username": null
                     *         },
                     *         "backoff_seconds": 1,
                     *         "base_url": "http://127.0.0.1:58505/v1",
                     *         "endpoints": [
                     *           {
                     *             "incremental": {
                     *               "cursor_field": "updated_at",
                     *               "initial_value": null,
                     *               "lookback_minutes": 0,
                     *               "lookback_values": 0,
                     *               "param": "depuis"
                     *             },
                     *             "name": "commandes",
                     *             "params": {},
                     *             "path": "/commandes",
                     *             "primary_key": null,
                     *             "records_path": null
                     *           }
                     *         ],
                     *         "headers": {},
                     *         "max_retries": 5,
                     *         "pagination": {
                     *           "cursor_param": "cursor",
                     *           "cursor_path": null,
                     *           "kind": "page_number",
                     *           "limit_param": "limit",
                     *           "max_pages": 10000,
                     *           "next_url_path": null,
                     *           "offset_param": "offset",
                     *           "page_param": "page",
                     *           "page_size": 3,
                     *           "size_param": "per_page",
                     *           "start_page": 1
                     *         },
                     *         "rate_limit_per_second": 5,
                     *         "timeout_seconds": 30
                     *       },
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "schedule": null,
                     *       "secrets_set": [
                     *         "token"
                     *       ],
                     *       "sources": [],
                     *       "type": "rest_api",
                     *       "updated_at": "2026-11-16T16:18:10.093915Z"
                     *     }
                     */
                    "application/json": components["schemas"]["ConnectionView"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    preview_api_projects__project_id__connections_preview_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ApiPreviewRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "duration_ms": 149,
                     *       "endpoint": "commandes",
                     *       "has_next_page": true,
                     *       "record_count": 3,
                     *       "records_path": "data",
                     *       "records_path_detected": true,
                     *       "relations": [
                     *         {
                     *           "from_column": "commandes_id",
                     *           "from_table": "commandes__lignes",
                     *           "to_column": "id",
                     *           "to_table": "commandes"
                     *         }
                     *       ],
                     *       "status_code": 200,
                     *       "tables": [
                     *         {
                     *           "columns": [
                     *             {
                     *               "name": "id",
                     *               "type": "integer"
                     *             },
                     *             {
                     *               "name": "updated_at",
                     *               "type": "string"
                     *             }
                     *           ],
                     *           "name": "commandes",
                     *           "parent": null,
                     *           "parent_key": null,
                     *           "path": [],
                     *           "record_count": 3,
                     *           "rows": [
                     *             {
                     *               "client.nom": "***",
                     *               "client.ville": "Lyon",
                     *               "id": 1,
                     *               "montant": 52.5,
                     *               "statut": "payée",
                     *               "updated_at": "2025-01-11T08:00:00Z"
                     *             },
                     *             {
                     *               "client.nom": "***",
                     *               "client.ville": "Nantes",
                     *               "id": 2,
                     *               "montant": 65,
                     *               "statut": "en attente",
                     *               "updated_at": "2025-01-12T08:00:00Z"
                     *             }
                     *           ]
                     *         },
                     *         {
                     *           "columns": [
                     *             {
                     *               "name": "_forja_key",
                     *               "type": "string"
                     *             },
                     *             {
                     *               "name": "commandes_id",
                     *               "type": "integer"
                     *             }
                     *           ],
                     *           "name": "commandes__lignes",
                     *           "parent": "commandes",
                     *           "parent_key": "commandes_id",
                     *           "path": [
                     *             "lignes"
                     *           ],
                     *           "record_count": 3,
                     *           "rows": [
                     *             {
                     *               "_forja_key": "9caec84c15a7cc6f6274821d2a0ca8ab",
                     *               "_position": 0,
                     *               "commandes_id": 1,
                     *               "quantite": 1,
                     *               "sku": "P-10"
                     *             },
                     *             {
                     *               "_forja_key": "5e82686e50cd0a94b7dbfc9e7d34e1b8",
                     *               "_position": 0,
                     *               "commandes_id": 2,
                     *               "quantite": 1,
                     *               "sku": "P-20"
                     *             }
                     *           ]
                     *         }
                     *       ],
                     *       "url": "http://127.0.0.1:58505/v1/commandes"
                     *     }
                     */
                    "application/json": components["schemas"]["ApiPreview"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    test_draft_connection_projects__project_id__connections_test_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ConnectionCreate"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "duration_ms": 111,
                     *       "message": "L'API répond (200).",
                     *       "ok": true,
                     *       "read_only": null,
                     *       "server_version": null,
                     *       "tested_at": "2026-11-16T16:18:05.961945Z"
                     *     }
                     */
                    "application/json": components["schemas"]["ConnectionTest"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_counters_projects__project_id__counters_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "gold_plan_to_review": false,
                     *       "marts_to_approve": 0,
                     *       "plans_to_review": 0,
                     *       "previews_to_check": 0
                     *     }
                     */
                    "application/json": components["schemas"]["ProjectCounters"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_gold_plan_projects__project_id__gold_plan_get: {
        parameters: {
            query?: {
                version?: number | null;
            };
            header?: never;
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "created_at": "2026-11-16T16:16:53.395672Z",
                     *       "date_dimension": {
                     *         "enabled": true,
                     *         "explanation": "Dimension date générée : un jour par ligne de la plus ancienne à la plus récente date des faits, avec année, trimestre, mois, semaine et jour en français, et un membre inconnu (-1)."
                     *       },
                     *       "dimensions": [
                     *         {
                     *           "attributes": [
                     *             {
                     *               "column": "nom",
                     *               "description": "",
                     *               "name": "nom",
                     *               "pii_treatment": null
                     *             },
                     *             {
                     *               "column": "prenom",
                     *               "description": "",
                     *               "name": "prenom",
                     *               "pii_treatment": null
                     *             }
                     *           ],
                     *           "explanation": "Dimension issue de clients : une ligne par id_client, clé de substitution client_key (empreinte déterministe de la clé naturelle), membre « inconnu » (-1) pour les clés absentes des faits. SCD1 : les attributs sont écrasés par leur dernière valeur (aucun changement observé entre les versions de la source).",
                     *           "extracted": false,
                     *           "latest_by": null,
                     *           "lookups": [],
                     *           "name": "dim_client",
                     *           "natural_key": [
                     *             "id_client"
                     *           ],
                     *           "scd": "scd1",
                     *           "source": "clients",
                     *           "surrogate_key": "client_key"
                     *         },
                     *         {
                     *           "attributes": [
                     *             {
                     *               "column": "libelle",
                     *               "description": "",
                     *               "name": "libelle",
                     *               "pii_treatment": null
                     *             },
                     *             {
                     *               "column": "categorie",
                     *               "description": "",
                     *               "name": "categorie",
                     *               "pii_treatment": null
                     *             }
                     *           ],
                     *           "explanation": "Dimension issue de produits : une ligne par code_produit, clé de substitution produit_key (empreinte déterministe de la clé naturelle), membre « inconnu » (-1) pour les clés absentes des faits. SCD1 : les attributs sont écrasés par leur dernière valeur (aucun changement observé entre les versions de la source).",
                     *           "extracted": false,
                     *           "latest_by": null,
                     *           "lookups": [],
                     *           "name": "dim_produit",
                     *           "natural_key": [
                     *             "code_produit"
                     *           ],
                     *           "scd": "scd1",
                     *           "source": "produits",
                     *           "surrogate_key": "produit_key"
                     *         }
                     *       ],
                     *       "facts": [
                     *         {
                     *           "date_keys": [
                     *             {
                     *               "column": "date_commande",
                     *               "explanation": "date_commande_key (commande) → dim_date (clé AAAAMMJJ) à partir de commandes.date_commande, au jour. Date principale du fait.",
                     *               "grain": "day",
                     *               "name": "date_commande_key",
                     *               "role": "commande",
                     *               "source": "commandes"
                     *             }
                     *           ],
                     *           "degenerate_dimensions": [
                     *             {
                     *               "column": "id_commande",
                     *               "name": "id_commande",
                     *               "source": "lignes_commande"
                     *             },
                     *             {
                     *               "column": "num_ligne",
                     *               "name": "num_ligne",
                     *               "source": "lignes_commande"
                     *             }
                     *           ],
                     *           "explanation": "Fait au grain une ligne par ligne de commande (id_commande, num_ligne) (id_commande, num_ligne). Enrichi par commandes le long de relations N-1, sans démultiplication. Les clés étrangères sans correspondance sont rattachées au membre inconnu (-1) : aucune ligne de fait n'est perdue.",
                     *           "foreign_keys": [
                     *             {
                     *               "column": "code_produit",
                     *               "dimension": "dim_produit",
                     *               "explanation": "produit_key → dim_produit via la relation confirmée lignes_commande.code_produit → produits.code_produit.",
                     *               "name": "produit_key",
                     *               "relation_id": "a3904cb78fea4b57a98bce11d6f911e8",
                     *               "source": "lignes_commande"
                     *             },
                     *             {
                     *               "column": "id_client",
                     *               "dimension": "dim_client",
                     *               "explanation": "client_key → dim_client via la relation confirmée commandes.id_client → clients.id_client.",
                     *               "name": "client_key",
                     *               "relation_id": "979cc813c0814153a0073113ab28ba87",
                     *               "source": "commandes"
                     *             }
                     *           ],
                     *           "grain": [
                     *             "id_commande",
                     *             "num_ligne"
                     *           ],
                     *           "grain_description": "une ligne par ligne de commande (id_commande, num_ligne)",
                     *           "joins": [
                     *             {
                     *               "explanation": "commandes joint via lignes_commande.id_commande → commandes.id_commande : une seule ligne de commandes par ligne du fait.",
                     *               "from_column": "id_commande",
                     *               "from_source": "lignes_commande",
                     *               "source": "commandes",
                     *               "to_column": "id_commande"
                     *             }
                     *           ],
                     *           "measures": [
                     *             {
                     *               "aggregation": "sum",
                     *               "description": "",
                     *               "explanation": "quantite = quantite, agrégée par somme par défaut.",
                     *               "expression": "quantite",
                     *               "name": "quantite"
                     *             },
                     *             {
                     *               "aggregation": "none",
                     *               "description": "",
                     *               "explanation": "prix_unitaire = prix_unitaire, agrégée par aucune (valeur unitaire non additive) par défaut.",
                     *               "expression": "prix_unitaire",
                     *               "name": "prix_unitaire"
                     *             }
                     *           ],
                     *           "name": "fct_ventes",
                     *           "primary_date": "date_commande_key",
                     *           "source": "lignes_commande"
                     *         }
                     *       ],
                     *       "id": "9f3fa79af01e4a2cb3811a86de95a7ef",
                     *       "issues": [],
                     *       "origin": "heuristic",
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "status": "applied",
                     *       "summary": "2 dimension(s), 1 fait(s), dimension date générée. Validation : 0 erreur(s), 0 avertissement(s).",
                     *       "updated_at": "2026-11-16T16:17:07.178842Z",
                     *       "version": 1,
                     *       "warnings": [
                     *         "commandes.frais_port n'est pas repris comme mesure de ligne_commande : il est au niveau de commandes, le sommer au grain de lignes_commande le multiplierait",
                     *         "commandes est un en-tête d'événement (référencé par lignes_commande) : ses dates, statuts et références sont joints à chaque fait, ce n'est pas une dimension"
                     *       ]
                     *     }
                     */
                    "application/json": components["schemas"]["GoldPlan"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    patch_gold_plan_projects__project_id__gold_plan_patch: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["GoldPlanPatch"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "created_at": "2026-11-16T16:17:41.107056Z",
                     *       "date_dimension": {
                     *         "enabled": true,
                     *         "explanation": "Dimension date générée : un jour par ligne de la plus ancienne à la plus récente date des faits, avec année, trimestre, mois, semaine et jour en français, et un membre inconnu (-1)."
                     *       },
                     *       "dimensions": [
                     *         {
                     *           "attributes": [
                     *             {
                     *               "column": "nom",
                     *               "description": "",
                     *               "name": "nom",
                     *               "pii_treatment": null
                     *             },
                     *             {
                     *               "column": "prenom",
                     *               "description": "",
                     *               "name": "prenom",
                     *               "pii_treatment": null
                     *             }
                     *           ],
                     *           "explanation": "Dimension issue de clients : une ligne par id_client et par version, clé de substitution client_key (empreinte déterministe de la clé naturelle), membre « inconnu » (-1) pour les clés absentes des faits. Historisée en SCD2 (valid_from, valid_to, is_current) : chaque changement d'attribut crée une nouvelle version et les faits pointent vers la version valide à leur date.",
                     *           "extracted": false,
                     *           "latest_by": null,
                     *           "lookups": [],
                     *           "name": "dim_client",
                     *           "natural_key": [
                     *             "id_client"
                     *           ],
                     *           "scd": "scd2",
                     *           "source": "clients",
                     *           "surrogate_key": "client_key"
                     *         },
                     *         {
                     *           "attributes": [
                     *             {
                     *               "column": "libelle",
                     *               "description": "",
                     *               "name": "libelle",
                     *               "pii_treatment": null
                     *             },
                     *             {
                     *               "column": "categorie",
                     *               "description": "",
                     *               "name": "categorie",
                     *               "pii_treatment": null
                     *             }
                     *           ],
                     *           "explanation": "Dimension issue de produits : une ligne par code_produit, clé de substitution produit_key (empreinte déterministe de la clé naturelle), membre « inconnu » (-1) pour les clés absentes des faits. SCD1 : les attributs sont écrasés par leur dernière valeur (aucun changement observé entre les versions de la source).",
                     *           "extracted": false,
                     *           "latest_by": null,
                     *           "lookups": [],
                     *           "name": "dim_produit",
                     *           "natural_key": [
                     *             "code_produit"
                     *           ],
                     *           "scd": "scd1",
                     *           "source": "produits",
                     *           "surrogate_key": "produit_key"
                     *         }
                     *       ],
                     *       "facts": [
                     *         {
                     *           "date_keys": [
                     *             {
                     *               "column": "date_commande",
                     *               "explanation": "date_commande_key (commande) → dim_date (clé AAAAMMJJ) à partir de commandes.date_commande, au jour. Date principale du fait.",
                     *               "grain": "day",
                     *               "name": "date_commande_key",
                     *               "role": "commande",
                     *               "source": "commandes"
                     *             }
                     *           ],
                     *           "degenerate_dimensions": [
                     *             {
                     *               "column": "id_commande",
                     *               "name": "id_commande",
                     *               "source": "lignes_commande"
                     *             },
                     *             {
                     *               "column": "num_ligne",
                     *               "name": "num_ligne",
                     *               "source": "lignes_commande"
                     *             }
                     *           ],
                     *           "explanation": "Fait au grain une ligne par ligne de commande (id_commande, num_ligne) (id_commande, num_ligne). Enrichi par commandes le long de relations N-1, sans démultiplication. Les clés étrangères sans correspondance sont rattachées au membre inconnu (-1) : aucune ligne de fait n'est perdue.",
                     *           "foreign_keys": [
                     *             {
                     *               "column": "code_produit",
                     *               "dimension": "dim_produit",
                     *               "explanation": "produit_key → dim_produit via la relation confirmée lignes_commande.code_produit → produits.code_produit.",
                     *               "name": "produit_key",
                     *               "relation_id": "a3904cb78fea4b57a98bce11d6f911e8",
                     *               "source": "lignes_commande"
                     *             },
                     *             {
                     *               "column": "id_client",
                     *               "dimension": "dim_client",
                     *               "explanation": "client_key → dim_client via la relation confirmée commandes.id_client → clients.id_client.",
                     *               "name": "client_key",
                     *               "relation_id": "979cc813c0814153a0073113ab28ba87",
                     *               "source": "commandes"
                     *             }
                     *           ],
                     *           "grain": [
                     *             "id_commande",
                     *             "num_ligne"
                     *           ],
                     *           "grain_description": "une ligne par ligne de commande (id_commande, num_ligne)",
                     *           "joins": [
                     *             {
                     *               "explanation": "commandes joint via lignes_commande.id_commande → commandes.id_commande : une seule ligne de commandes par ligne du fait.",
                     *               "from_column": "id_commande",
                     *               "from_source": "lignes_commande",
                     *               "source": "commandes",
                     *               "to_column": "id_commande"
                     *             }
                     *           ],
                     *           "measures": [
                     *             {
                     *               "aggregation": "sum",
                     *               "description": "",
                     *               "explanation": "quantite = quantite, agrégée par somme par défaut.",
                     *               "expression": "quantite",
                     *               "name": "quantite"
                     *             },
                     *             {
                     *               "aggregation": "none",
                     *               "description": "",
                     *               "explanation": "prix_unitaire = prix_unitaire, agrégée par aucune (valeur unitaire non additive) par défaut.",
                     *               "expression": "prix_unitaire",
                     *               "name": "prix_unitaire"
                     *             }
                     *           ],
                     *           "name": "fct_ventes",
                     *           "primary_date": "date_commande_key",
                     *           "source": "lignes_commande"
                     *         }
                     *       ],
                     *       "id": "e827d51bce704ca49b31cacbebea3f46",
                     *       "issues": [],
                     *       "origin": "heuristic",
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "status": "draft",
                     *       "summary": "2 dimension(s), 1 fait(s), dimension date générée. Validation : 0 erreur(s), 0 avertissement(s).",
                     *       "updated_at": "2026-11-16T16:17:41.107056Z",
                     *       "version": 3,
                     *       "warnings": []
                     *     }
                     */
                    "application/json": components["schemas"]["GoldPlan"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    adopt_gold_plan_projects__project_id__gold_plan_adopt_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AdoptRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "created_at": "2026-11-16T16:17:42.081980Z",
                     *       "date_dimension": {
                     *         "enabled": true,
                     *         "explanation": "Dimension date générée : un jour par ligne de la plus ancienne à la plus récente date des faits, avec année, trimestre, mois, semaine et jour en français, et un membre inconnu (-1)."
                     *       },
                     *       "dimensions": [
                     *         {
                     *           "attributes": [
                     *             {
                     *               "column": "nom",
                     *               "description": "",
                     *               "name": "nom",
                     *               "pii_treatment": null
                     *             },
                     *             {
                     *               "column": "prenom",
                     *               "description": "",
                     *               "name": "prenom",
                     *               "pii_treatment": null
                     *             }
                     *           ],
                     *           "explanation": "Dimension issue de clients : une ligne par id_client et par version, clé de substitution client_key (empreinte déterministe de la clé naturelle), membre « inconnu » (-1) pour les clés absentes des faits. Historisée en SCD2 (valid_from, valid_to, is_current) : chaque changement d'attribut crée une nouvelle version et les faits pointent vers la version valide à leur date.",
                     *           "extracted": false,
                     *           "latest_by": null,
                     *           "lookups": [],
                     *           "name": "dim_client",
                     *           "natural_key": [
                     *             "id_client"
                     *           ],
                     *           "scd": "scd2",
                     *           "source": "clients",
                     *           "surrogate_key": "client_key"
                     *         },
                     *         {
                     *           "attributes": [
                     *             {
                     *               "column": "libelle",
                     *               "description": "",
                     *               "name": "libelle",
                     *               "pii_treatment": null
                     *             },
                     *             {
                     *               "column": "categorie",
                     *               "description": "",
                     *               "name": "categorie",
                     *               "pii_treatment": null
                     *             }
                     *           ],
                     *           "explanation": "Dimension issue de produits : une ligne par code_produit, clé de substitution produit_key (empreinte déterministe de la clé naturelle), membre « inconnu » (-1) pour les clés absentes des faits. SCD1 : les attributs sont écrasés par leur dernière valeur (aucun changement observé entre les versions de la source).",
                     *           "extracted": false,
                     *           "latest_by": null,
                     *           "lookups": [],
                     *           "name": "dim_produit",
                     *           "natural_key": [
                     *             "code_produit"
                     *           ],
                     *           "scd": "scd1",
                     *           "source": "produits",
                     *           "surrogate_key": "produit_key"
                     *         }
                     *       ],
                     *       "facts": [
                     *         {
                     *           "date_keys": [
                     *             {
                     *               "column": "date_commande",
                     *               "explanation": "date_commande_key (commande) → dim_date (clé AAAAMMJJ) à partir de commandes.date_commande, au jour. Date principale du fait.",
                     *               "grain": "day",
                     *               "name": "date_commande_key",
                     *               "role": "commande",
                     *               "source": "commandes"
                     *             }
                     *           ],
                     *           "degenerate_dimensions": [
                     *             {
                     *               "column": "id_commande",
                     *               "name": "id_commande",
                     *               "source": "lignes_commande"
                     *             },
                     *             {
                     *               "column": "num_ligne",
                     *               "name": "num_ligne",
                     *               "source": "lignes_commande"
                     *             }
                     *           ],
                     *           "explanation": "Fait au grain une ligne par ligne de commande (id_commande, num_ligne) (id_commande, num_ligne). Enrichi par commandes le long de relations N-1, sans démultiplication. Les clés étrangères sans correspondance sont rattachées au membre inconnu (-1) : aucune ligne de fait n'est perdue.",
                     *           "foreign_keys": [
                     *             {
                     *               "column": "code_produit",
                     *               "dimension": "dim_produit",
                     *               "explanation": "produit_key → dim_produit via la relation confirmée lignes_commande.code_produit → produits.code_produit.",
                     *               "name": "produit_key",
                     *               "relation_id": "a3904cb78fea4b57a98bce11d6f911e8",
                     *               "source": "lignes_commande"
                     *             },
                     *             {
                     *               "column": "id_client",
                     *               "dimension": "dim_client",
                     *               "explanation": "client_key → dim_client via la relation confirmée commandes.id_client → clients.id_client.",
                     *               "name": "client_key",
                     *               "relation_id": "979cc813c0814153a0073113ab28ba87",
                     *               "source": "commandes"
                     *             }
                     *           ],
                     *           "grain": [
                     *             "id_commande",
                     *             "num_ligne"
                     *           ],
                     *           "grain_description": "une ligne par ligne de commande (id_commande, num_ligne)",
                     *           "joins": [
                     *             {
                     *               "explanation": "commandes joint via lignes_commande.id_commande → commandes.id_commande : une seule ligne de commandes par ligne du fait.",
                     *               "from_column": "id_commande",
                     *               "from_source": "lignes_commande",
                     *               "source": "commandes",
                     *               "to_column": "id_commande"
                     *             }
                     *           ],
                     *           "measures": [
                     *             {
                     *               "aggregation": "sum",
                     *               "description": "",
                     *               "explanation": "quantite = quantite, agrégée par somme par défaut.",
                     *               "expression": "quantite",
                     *               "name": "quantite"
                     *             },
                     *             {
                     *               "aggregation": "none",
                     *               "description": "",
                     *               "explanation": "prix_unitaire = prix_unitaire, agrégée par aucune (valeur unitaire non additive) par défaut.",
                     *               "expression": "prix_unitaire",
                     *               "name": "prix_unitaire"
                     *             }
                     *           ],
                     *           "name": "fct_ventes",
                     *           "primary_date": "date_commande_key",
                     *           "source": "lignes_commande"
                     *         }
                     *       ],
                     *       "id": "f3f2a2cca3904a1b98e202ab385ae673",
                     *       "issues": [],
                     *       "origin": "llm:ollama/qwen3.5:9b",
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "status": "draft",
                     *       "summary": "2 dimension(s), 1 fait(s), dimension date générée. Validation : 0 erreur(s), 0 avertissement(s).",
                     *       "updated_at": "2026-11-16T16:17:42.081980Z",
                     *       "version": 4,
                     *       "warnings": []
                     *     }
                     */
                    "application/json": components["schemas"]["GoldPlan"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    approve_gold_plan_projects__project_id__gold_plan_approve_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "created_at": "2026-11-16T16:17:42.081980Z",
                     *       "date_dimension": {
                     *         "enabled": true,
                     *         "explanation": "Dimension date générée : un jour par ligne de la plus ancienne à la plus récente date des faits, avec année, trimestre, mois, semaine et jour en français, et un membre inconnu (-1)."
                     *       },
                     *       "dimensions": [
                     *         {
                     *           "attributes": [
                     *             {
                     *               "column": "nom",
                     *               "description": "",
                     *               "name": "nom",
                     *               "pii_treatment": null
                     *             },
                     *             {
                     *               "column": "prenom",
                     *               "description": "",
                     *               "name": "prenom",
                     *               "pii_treatment": null
                     *             }
                     *           ],
                     *           "explanation": "Dimension issue de clients : une ligne par id_client et par version, clé de substitution client_key (empreinte déterministe de la clé naturelle), membre « inconnu » (-1) pour les clés absentes des faits. Historisée en SCD2 (valid_from, valid_to, is_current) : chaque changement d'attribut crée une nouvelle version et les faits pointent vers la version valide à leur date.",
                     *           "extracted": false,
                     *           "latest_by": null,
                     *           "lookups": [],
                     *           "name": "dim_client",
                     *           "natural_key": [
                     *             "id_client"
                     *           ],
                     *           "scd": "scd2",
                     *           "source": "clients",
                     *           "surrogate_key": "client_key"
                     *         },
                     *         {
                     *           "attributes": [
                     *             {
                     *               "column": "libelle",
                     *               "description": "",
                     *               "name": "libelle",
                     *               "pii_treatment": null
                     *             },
                     *             {
                     *               "column": "categorie",
                     *               "description": "",
                     *               "name": "categorie",
                     *               "pii_treatment": null
                     *             }
                     *           ],
                     *           "explanation": "Dimension issue de produits : une ligne par code_produit, clé de substitution produit_key (empreinte déterministe de la clé naturelle), membre « inconnu » (-1) pour les clés absentes des faits. SCD1 : les attributs sont écrasés par leur dernière valeur (aucun changement observé entre les versions de la source).",
                     *           "extracted": false,
                     *           "latest_by": null,
                     *           "lookups": [],
                     *           "name": "dim_produit",
                     *           "natural_key": [
                     *             "code_produit"
                     *           ],
                     *           "scd": "scd1",
                     *           "source": "produits",
                     *           "surrogate_key": "produit_key"
                     *         }
                     *       ],
                     *       "facts": [
                     *         {
                     *           "date_keys": [
                     *             {
                     *               "column": "date_commande",
                     *               "explanation": "date_commande_key (commande) → dim_date (clé AAAAMMJJ) à partir de commandes.date_commande, au jour. Date principale du fait.",
                     *               "grain": "day",
                     *               "name": "date_commande_key",
                     *               "role": "commande",
                     *               "source": "commandes"
                     *             }
                     *           ],
                     *           "degenerate_dimensions": [
                     *             {
                     *               "column": "id_commande",
                     *               "name": "id_commande",
                     *               "source": "lignes_commande"
                     *             },
                     *             {
                     *               "column": "num_ligne",
                     *               "name": "num_ligne",
                     *               "source": "lignes_commande"
                     *             }
                     *           ],
                     *           "explanation": "Fait au grain une ligne par ligne de commande (id_commande, num_ligne) (id_commande, num_ligne). Enrichi par commandes le long de relations N-1, sans démultiplication. Les clés étrangères sans correspondance sont rattachées au membre inconnu (-1) : aucune ligne de fait n'est perdue.",
                     *           "foreign_keys": [
                     *             {
                     *               "column": "code_produit",
                     *               "dimension": "dim_produit",
                     *               "explanation": "produit_key → dim_produit via la relation confirmée lignes_commande.code_produit → produits.code_produit.",
                     *               "name": "produit_key",
                     *               "relation_id": "a3904cb78fea4b57a98bce11d6f911e8",
                     *               "source": "lignes_commande"
                     *             },
                     *             {
                     *               "column": "id_client",
                     *               "dimension": "dim_client",
                     *               "explanation": "client_key → dim_client via la relation confirmée commandes.id_client → clients.id_client.",
                     *               "name": "client_key",
                     *               "relation_id": "979cc813c0814153a0073113ab28ba87",
                     *               "source": "commandes"
                     *             }
                     *           ],
                     *           "grain": [
                     *             "id_commande",
                     *             "num_ligne"
                     *           ],
                     *           "grain_description": "une ligne par ligne de commande (id_commande, num_ligne)",
                     *           "joins": [
                     *             {
                     *               "explanation": "commandes joint via lignes_commande.id_commande → commandes.id_commande : une seule ligne de commandes par ligne du fait.",
                     *               "from_column": "id_commande",
                     *               "from_source": "lignes_commande",
                     *               "source": "commandes",
                     *               "to_column": "id_commande"
                     *             }
                     *           ],
                     *           "measures": [
                     *             {
                     *               "aggregation": "sum",
                     *               "description": "",
                     *               "explanation": "quantite = quantite, agrégée par somme par défaut.",
                     *               "expression": "quantite",
                     *               "name": "quantite"
                     *             },
                     *             {
                     *               "aggregation": "none",
                     *               "description": "",
                     *               "explanation": "prix_unitaire = prix_unitaire, agrégée par aucune (valeur unitaire non additive) par défaut.",
                     *               "expression": "prix_unitaire",
                     *               "name": "prix_unitaire"
                     *             }
                     *           ],
                     *           "name": "fct_ventes",
                     *           "primary_date": "date_commande_key",
                     *           "source": "lignes_commande"
                     *         }
                     *       ],
                     *       "id": "f3f2a2cca3904a1b98e202ab385ae673",
                     *       "issues": [],
                     *       "origin": "llm:ollama/qwen3.5:9b",
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "status": "approved",
                     *       "summary": "2 dimension(s), 1 fait(s), dimension date générée. Validation : 0 erreur(s), 0 avertissement(s).",
                     *       "updated_at": "2026-11-16T16:17:42.330677Z",
                     *       "version": 4,
                     *       "warnings": []
                     *     }
                     */
                    "application/json": components["schemas"]["GoldPlan"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_gold_plan_issues_projects__project_id__gold_plan_issues_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /** @example [] */
                    "application/json": components["schemas"]["ValidationIssue"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_llm_estimate_projects__project_id__gold_plan_llm_estimate_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "available": true,
                     *       "context_tokens": 2400,
                     *       "estimated_seconds": null,
                     *       "full_context_tokens": 3900,
                     *       "measured_calls": 0,
                     *       "origin": "llm:ollama/qwen3.5:9b",
                     *       "tokens_per_second": null
                     *     }
                     */
                    "application/json": components["schemas"]["LLMEstimate"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    propose_gold_plan_projects__project_id__gold_plan_propose_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["ProposeRequest"] | null;
            };
        };
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "attempts": 1,
                     *       "cancel_requested": false,
                     *       "created_at": "2026-11-16T16:17:41.306057Z",
                     *       "created_by": "7a1723dd00c74a45bfcd68c654300df5",
                     *       "error": null,
                     *       "finished_at": "2026-11-16T16:17:41.805634Z",
                     *       "id": "0a26907c5f974bdea3461c5847f8ff37",
                     *       "metrics": {
                     *         "dbt_tests": null,
                     *         "duplicates_removed": 0,
                     *         "duration_seconds": 0.432,
                     *         "exports": [],
                     *         "llm_calls": [],
                     *         "loads": [],
                     *         "models": [],
                     *         "profiled_sources": 0,
                     *         "relations_detected": 0,
                     *         "rows_loaded": 0,
                     *         "rows_read": 0,
                     *         "rows_rejected": 0,
                     *         "rows_valid": 0,
                     *         "serving_path": null,
                     *         "sources": [],
                     *         "unknown_member_rows": []
                     *       },
                     *       "params": {
                     *         "chain": false,
                     *         "connection_id": null,
                     *         "csv_delimiter": null,
                     *         "formats": [
                     *           "parquet",
                     *           "csv"
                     *         ],
                     *         "full_refresh": false,
                     *         "mart_request_id": null,
                     *         "schedule_id": null,
                     *         "source_ids": null,
                     *         "trigger": "manual",
                     *         "type": "gold_proposal",
                     *         "upload_id": null,
                     *         "use_llm": true
                     *       },
                     *       "progress": {
                     *         "done": [],
                     *         "failed": [],
                     *         "message": "validation de la proposition",
                     *         "percent": 100,
                     *         "running": [],
                     *         "step": "validation",
                     *         "updated_at": "2026-11-16T16:17:41.791190Z"
                     *       },
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "result": {
                     *         "alternative": {
                     *           "based_on": 3,
                     *           "issues": [],
                     *           "model": {
                     *             "date_dimension": {
                     *               "enabled": true,
                     *               "explanation": "Dimension date générée : un jour par ligne de la plus ancienne à la plus récente date des faits, avec année, trimestre, mois, semaine et jour en français, et un membre inconnu (-1)."
                     *             },
                     *             "dimensions": [
                     *               {
                     *                 "attributes": [
                     *                   {
                     *                     "column": "nom",
                     *                     "description": "",
                     *                     "name": "nom",
                     *                     "pii_treatment": null
                     *                   },
                     *                   {
                     *                     "column": "prenom",
                     *                     "description": "",
                     *                     "name": "prenom",
                     *                     "pii_treatment": null
                     *                   }
                     *                 ],
                     *                 "explanation": "Dimension issue de clients : une ligne par id_client et par version, clé de substitution client_key (empreinte déterministe de la clé naturelle), membre « inconnu » (-1) pour les clés absentes des faits. Historisée en SCD2 (valid_from, valid_to, is_current) : chaque changement d'attribut crée une nouvelle version et les faits pointent vers la version valide à leur date.",
                     *                 "extracted": false,
                     *                 "latest_by": null,
                     *                 "lookups": [],
                     *                 "name": "dim_client",
                     *                 "natural_key": [
                     *                   "id_client"
                     *                 ],
                     *                 "scd": "scd2",
                     *                 "source": "clients",
                     *                 "surrogate_key": "client_key"
                     *               },
                     *               {
                     *                 "attributes": [
                     *                   {
                     *                     "column": "libelle",
                     *                     "description": "",
                     *                     "name": "libelle",
                     *                     "pii_treatment": null
                     *                   },
                     *                   {
                     *                     "column": "categorie",
                     *                     "description": "",
                     *                     "name": "categorie",
                     *                     "pii_treatment": null
                     *                   }
                     *                 ],
                     *                 "explanation": "Dimension issue de produits : une ligne par code_produit, clé de substitution produit_key (empreinte déterministe de la clé naturelle), membre « inconnu » (-1) pour les clés absentes des faits. SCD1 : les attributs sont écrasés par leur dernière valeur (aucun changement observé entre les versions de la source).",
                     *                 "extracted": false,
                     *                 "latest_by": null,
                     *                 "lookups": [],
                     *                 "name": "dim_produit",
                     *                 "natural_key": [
                     *                   "code_produit"
                     *                 ],
                     *                 "scd": "scd1",
                     *                 "source": "produits",
                     *                 "surrogate_key": "produit_key"
                     *               }
                     *             ],
                     *             "facts": [
                     *               {
                     *                 "date_keys": [
                     *                   {
                     *                     "column": "date_commande",
                     *                     "explanation": "date_commande_key (commande) → dim_date (clé AAAAMMJJ) à partir de commandes.date_commande, au jour. Date principale du fait.",
                     *                     "grain": "day",
                     *                     "name": "date_commande_key",
                     *                     "role": "commande",
                     *                     "source": "commandes"
                     *                   }
                     *                 ],
                     *                 "degenerate_dimensions": [
                     *                   {
                     *                     "column": "id_commande",
                     *                     "name": "id_commande",
                     *                     "source": "lignes_commande"
                     *                   },
                     *                   {
                     *                     "column": "num_ligne",
                     *                     "name": "num_ligne",
                     *                     "source": "lignes_commande"
                     *                   }
                     *                 ],
                     *                 "explanation": "Fait au grain une ligne par ligne de commande (id_commande, num_ligne) (id_commande, num_ligne). Enrichi par commandes le long de relations N-1, sans démultiplication. Les clés étrangères sans correspondance sont rattachées au membre inconnu (-1) : aucune ligne de fait n'est perdue.",
                     *                 "foreign_keys": [
                     *                   {
                     *                     "column": "code_produit",
                     *                     "dimension": "dim_produit",
                     *                     "explanation": "produit_key → dim_produit via la relation confirmée lignes_commande.code_produit → produits.code_produit.",
                     *                     "name": "produit_key",
                     *                     "relation_id": "a3904cb78fea4b57a98bce11d6f911e8",
                     *                     "source": "lignes_commande"
                     *                   },
                     *                   {
                     *                     "column": "id_client",
                     *                     "dimension": "dim_client",
                     *                     "explanation": "client_key → dim_client via la relation confirmée commandes.id_client → clients.id_client.",
                     *                     "name": "client_key",
                     *                     "relation_id": "979cc813c0814153a0073113ab28ba87",
                     *                     "source": "commandes"
                     *                   }
                     *                 ],
                     *                 "grain": [
                     *                   "id_commande",
                     *                   "num_ligne"
                     *                 ],
                     *                 "grain_description": "une ligne par ligne de commande (id_commande, num_ligne)",
                     *                 "joins": [
                     *                   {
                     *                     "explanation": "commandes joint via lignes_commande.id_commande → commandes.id_commande : une seule ligne de commandes par ligne du fait.",
                     *                     "from_column": "id_commande",
                     *                     "from_source": "lignes_commande",
                     *                     "source": "commandes",
                     *                     "to_column": "id_commande"
                     *                   }
                     *                 ],
                     *                 "measures": [
                     *                   {
                     *                     "aggregation": "sum",
                     *                     "description": "",
                     *                     "explanation": "quantite = quantite, agrégée par somme par défaut.",
                     *                     "expression": "quantite",
                     *                     "name": "quantite"
                     *                   },
                     *                   {
                     *                     "aggregation": "none",
                     *                     "description": "",
                     *                     "explanation": "prix_unitaire = prix_unitaire, agrégée par aucune (valeur unitaire non additive) par défaut.",
                     *                     "expression": "prix_unitaire",
                     *                     "name": "prix_unitaire"
                     *                   }
                     *                 ],
                     *                 "name": "fct_ventes",
                     *                 "primary_date": "date_commande_key",
                     *                 "source": "lignes_commande"
                     *               }
                     *             ]
                     *           },
                     *           "origin": "llm:ollama/qwen3.5:9b",
                     *           "warnings": []
                     *         },
                     *         "based_on": 3,
                     *         "errors": 0,
                     *         "origin": "llm:ollama/qwen3.5:9b",
                     *         "warnings": []
                     *       },
                     *       "started_at": "2026-11-16T16:17:41.355546Z",
                     *       "status": "succeeded",
                     *       "type": "gold_proposal"
                     *     }
                     */
                    "application/json": components["schemas"]["Job"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_gold_plans_projects__project_id__gold_plans_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example [
                     *       {
                     *         "created_at": "2026-11-16T16:16:53.395672Z",
                     *         "date_dimension": {
                     *           "enabled": true,
                     *           "explanation": "Dimension date générée : un jour par ligne de la plus ancienne à la plus récente date des faits, avec année, trimestre, mois, semaine et jour en français, et un membre inconnu (-1)."
                     *         },
                     *         "dimensions": [
                     *           {
                     *             "attributes": [
                     *               {
                     *                 "column": "nom",
                     *                 "description": "",
                     *                 "name": "nom",
                     *                 "pii_treatment": null
                     *               },
                     *               {
                     *                 "column": "prenom",
                     *                 "description": "",
                     *                 "name": "prenom",
                     *                 "pii_treatment": null
                     *               }
                     *             ],
                     *             "explanation": "Dimension issue de clients : une ligne par id_client, clé de substitution client_key (empreinte déterministe de la clé naturelle), membre « inconnu » (-1) pour les clés absentes des faits. SCD1 : les attributs sont écrasés par leur dernière valeur (aucun changement observé entre les versions de la source).",
                     *             "extracted": false,
                     *             "latest_by": null,
                     *             "lookups": [],
                     *             "name": "dim_client",
                     *             "natural_key": [
                     *               "id_client"
                     *             ],
                     *             "scd": "scd1",
                     *             "source": "clients",
                     *             "surrogate_key": "client_key"
                     *           },
                     *           {
                     *             "attributes": [
                     *               {
                     *                 "column": "libelle",
                     *                 "description": "",
                     *                 "name": "libelle",
                     *                 "pii_treatment": null
                     *               },
                     *               {
                     *                 "column": "categorie",
                     *                 "description": "",
                     *                 "name": "categorie",
                     *                 "pii_treatment": null
                     *               }
                     *             ],
                     *             "explanation": "Dimension issue de produits : une ligne par code_produit, clé de substitution produit_key (empreinte déterministe de la clé naturelle), membre « inconnu » (-1) pour les clés absentes des faits. SCD1 : les attributs sont écrasés par leur dernière valeur (aucun changement observé entre les versions de la source).",
                     *             "extracted": false,
                     *             "latest_by": null,
                     *             "lookups": [],
                     *             "name": "dim_produit",
                     *             "natural_key": [
                     *               "code_produit"
                     *             ],
                     *             "scd": "scd1",
                     *             "source": "produits",
                     *             "surrogate_key": "produit_key"
                     *           }
                     *         ],
                     *         "facts": [
                     *           {
                     *             "date_keys": [
                     *               {
                     *                 "column": "date_commande",
                     *                 "explanation": "date_commande_key (commande) → dim_date (clé AAAAMMJJ) à partir de commandes.date_commande, au jour. Date principale du fait.",
                     *                 "grain": "day",
                     *                 "name": "date_commande_key",
                     *                 "role": "commande",
                     *                 "source": "commandes"
                     *               }
                     *             ],
                     *             "degenerate_dimensions": [
                     *               {
                     *                 "column": "id_commande",
                     *                 "name": "id_commande",
                     *                 "source": "lignes_commande"
                     *               },
                     *               {
                     *                 "column": "num_ligne",
                     *                 "name": "num_ligne",
                     *                 "source": "lignes_commande"
                     *               }
                     *             ],
                     *             "explanation": "Fait au grain une ligne par ligne de commande (id_commande, num_ligne) (id_commande, num_ligne). Enrichi par commandes le long de relations N-1, sans démultiplication. Les clés étrangères sans correspondance sont rattachées au membre inconnu (-1) : aucune ligne de fait n'est perdue.",
                     *             "foreign_keys": [
                     *               {
                     *                 "column": "code_produit",
                     *                 "dimension": "dim_produit",
                     *                 "explanation": "produit_key → dim_produit via la relation confirmée lignes_commande.code_produit → produits.code_produit.",
                     *                 "name": "produit_key",
                     *                 "relation_id": "a3904cb78fea4b57a98bce11d6f911e8",
                     *                 "source": "lignes_commande"
                     *               },
                     *               {
                     *                 "column": "id_client",
                     *                 "dimension": "dim_client",
                     *                 "explanation": "client_key → dim_client via la relation confirmée commandes.id_client → clients.id_client.",
                     *                 "name": "client_key",
                     *                 "relation_id": "979cc813c0814153a0073113ab28ba87",
                     *                 "source": "commandes"
                     *               }
                     *             ],
                     *             "grain": [
                     *               "id_commande",
                     *               "num_ligne"
                     *             ],
                     *             "grain_description": "une ligne par ligne de commande (id_commande, num_ligne)",
                     *             "joins": [
                     *               {
                     *                 "explanation": "commandes joint via lignes_commande.id_commande → commandes.id_commande : une seule ligne de commandes par ligne du fait.",
                     *                 "from_column": "id_commande",
                     *                 "from_source": "lignes_commande",
                     *                 "source": "commandes",
                     *                 "to_column": "id_commande"
                     *               }
                     *             ],
                     *             "measures": [
                     *               {
                     *                 "aggregation": "sum",
                     *                 "description": "",
                     *                 "explanation": "quantite = quantite, agrégée par somme par défaut.",
                     *                 "expression": "quantite",
                     *                 "name": "quantite"
                     *               },
                     *               {
                     *                 "aggregation": "none",
                     *                 "description": "",
                     *                 "explanation": "prix_unitaire = prix_unitaire, agrégée par aucune (valeur unitaire non additive) par défaut.",
                     *                 "expression": "prix_unitaire",
                     *                 "name": "prix_unitaire"
                     *               }
                     *             ],
                     *             "name": "fct_ventes",
                     *             "primary_date": "date_commande_key",
                     *             "source": "lignes_commande"
                     *           }
                     *         ],
                     *         "id": "9f3fa79af01e4a2cb3811a86de95a7ef",
                     *         "issues": [],
                     *         "origin": "heuristic",
                     *         "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *         "status": "applied",
                     *         "summary": "2 dimension(s), 1 fait(s), dimension date générée. Validation : 0 erreur(s), 0 avertissement(s).",
                     *         "updated_at": "2026-11-16T16:17:07.178842Z",
                     *         "version": 1,
                     *         "warnings": [
                     *           "commandes.frais_port n'est pas repris comme mesure de ligne_commande : il est au niveau de commandes, le sommer au grain de lignes_commande le multiplierait",
                     *           "commandes est un en-tête d'événement (référencé par lignes_commande) : ses dates, statuts et références sont joints à chaque fait, ce n'est pas une dimension"
                     *         ]
                     *       }
                     *     ]
                     */
                    "application/json": components["schemas"]["GoldPlan"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_graph_projects__project_id__graph_get: {
        parameters: {
            query?: never;
            header?: {
                "if-none-match"?: string | null;
            };
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "edges": [
                     *         {
                     *           "confidence": null,
                     *           "id": "src_catalogue->stg_catalogue",
                     *           "source": "src_catalogue",
                     *           "state": "applied",
                     *           "target": "stg_catalogue",
                     *           "type": "lineage"
                     *         },
                     *         {
                     *           "confidence": null,
                     *           "id": "src_clients->stg_clients",
                     *           "source": "src_clients",
                     *           "state": "applied",
                     *           "target": "stg_clients",
                     *           "type": "lineage"
                     *         }
                     *       ],
                     *       "lanes": [
                     *         {
                     *           "lane": "sources",
                     *           "states": {
                     *             "applied": 5
                     *           },
                     *           "total": 5
                     *         },
                     *         {
                     *           "lane": "cleaning",
                     *           "states": {
                     *             "applied": 3,
                     *             "pending": 2
                     *           },
                     *           "total": 5
                     *         }
                     *       ],
                     *       "nodes": [
                     *         {
                     *           "connection_id": null,
                     *           "counts": {
                     *             "columns": 5,
                     *             "rows": 12,
                     *             "rules": null,
                     *             "tables": null
                     *           },
                     *           "highlights": [
                     *             "code_produit",
                     *             "libelle"
                     *           ],
                     *           "id": "src_catalogue",
                     *           "label": "Source catalogue.csv",
                     *           "lane": "sources",
                     *           "message": null,
                     *           "name": "catalogue.csv",
                     *           "origin": "file",
                     *           "pii_columns": [],
                     *           "pii_count": 0,
                     *           "quality_score": 100,
                     *           "ref": "1f7c6724515c4fdc8d6547928843299d",
                     *           "review_count": 0,
                     *           "run": {
                     *             "finished_at": "2026-11-16T16:17:45.300286Z",
                     *             "percent": null,
                     *             "run_id": "24200944d8e8403da98f9a7a26916f3b",
                     *             "status": "succeeded",
                     *             "type": "profile"
                     *           },
                     *           "state": "applied",
                     *           "type": "source"
                     *         },
                     *         {
                     *           "connection_id": null,
                     *           "counts": {
                     *             "columns": 5,
                     *             "rows": null,
                     *             "rules": 5,
                     *             "tables": null
                     *           },
                     *           "highlights": [
                     *             "code_produit",
                     *             "libelle"
                     *           ],
                     *           "id": "stg_catalogue",
                     *           "label": "Nettoyage de catalogue",
                     *           "lane": "cleaning",
                     *           "message": "Plan validé, table à construire",
                     *           "name": "catalogue",
                     *           "origin": null,
                     *           "pii_columns": [],
                     *           "pii_count": 0,
                     *           "quality_score": null,
                     *           "ref": "1f7c6724515c4fdc8d6547928843299d",
                     *           "review_count": 0,
                     *           "run": null,
                     *           "state": "pending",
                     *           "type": "silver"
                     *         }
                     *       ],
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "version": "82b0c0fd53335d29"
                     *     }
                     */
                    "application/json": components["schemas"]["ProjectGraph"];
                };
            };
            /** @description Graph unchanged since the ETag */
            304: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_invitations_projects__project_id__invitations_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example [
                     *       {
                     *         "accepted_at": null,
                     *         "created_at": "2026-11-16T16:17:34.592974Z",
                     *         "email": "nouveau@exemple.fr",
                     *         "expires_at": "2026-11-23T16:17:34.592974Z",
                     *         "id": "9d1f62d5da064bb3805fbcf4730f774e",
                     *         "invited_by": "c48c0711f7af4235962235ef002d1c85",
                     *         "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *         "revoked_at": null,
                     *         "role": "analyst",
                     *         "token": null
                     *       }
                     *     ]
                     */
                    "application/json": components["schemas"]["Invitation"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    invite_projects__project_id__invitations_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["InvitationCreate"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "accepted_at": null,
                     *       "created_at": "2026-11-16T16:17:34.633824Z",
                     *       "email": "erreur@exemple.fr",
                     *       "expires_at": "2026-11-23T16:17:34.633824Z",
                     *       "id": "a044f923ddb54dfabded3a99f63bcce7",
                     *       "invited_by": "c48c0711f7af4235962235ef002d1c85",
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "revoked_at": null,
                     *       "role": "analyst",
                     *       "token": "…"
                     *     }
                     */
                    "application/json": components["schemas"]["Invitation"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    revoke_invitation_projects__project_id__invitations__invitation_id__delete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                invitation_id: string;
                project_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_mart_requests_projects__project_id__mart_requests_get: {
        parameters: {
            query?: {
                limit?: number;
                offset?: number;
                status?: components["schemas"]["MartStatus"] | null;
                /** @description latest: the last version (and the last previewed one); all: every one */
                versions?: "latest" | "all";
            };
            header?: never;
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "items": [
                     *         {
                     *           "approved_at": null,
                     *           "approved_by": null,
                     *           "approved_by_email": null,
                     *           "bindings": {
                     *             "vente": "metric:montant"
                     *           },
                     *           "created_at": "2026-11-16T16:17:48.643577Z",
                     *           "destination": null,
                     *           "exports": [],
                     *           "id": "534d050df9004467ac65bd7c4c0306c5",
                     *           "iterations": [
                     *             {
                     *               "answer": null,
                     *               "clarification": null,
                     *               "context_tokens": 153,
                     *               "created_at": "2026-11-16T16:17:49.939607Z",
                     *               "effective": "seulement le T1",
                     *               "error": null,
                     *               "instruction": "seulement le T1",
                     *               "job_id": "5a0a6d383864442c82c822aafe408a51",
                     *               "kind": "refinement",
                     *               "llm": null,
                     *               "option_counts": [],
                     *               "path": "parser",
                     *               "preview": {
                     *                 "columns": [
                     *                   {
                     *                     "additivity": null,
                     *                     "detail": "",
                     *                     "format": null,
                     *                     "kind": "axis",
                     *                     "label": "Produit",
                     *                     "name": "libelle",
                     *                     "pii": null,
                     *                     "ref": "attribute:produit.libelle",
                     *                     "unit": null
                     *                   },
                     *                   {
                     *                     "additivity": "additive",
                     *                     "detail": "Chiffre d'affaires cumulé sur la période (montant, devise non précisée).",
                     *                     "format": "currency",
                     *                     "kind": "metric",
                     *                     "label": "Chiffre d'affaires",
                     *                     "name": "montant",
                     *                     "pii": null,
                     *                     "ref": "metric:montant",
                     *                     "unit": null
                     *                   }
                     *                 ],
                     *                 "controls": [
                     *                   {
                     *                     "code": "reconciliation",
                     *                     "details": {
                     *                       "fact_total": 2224.5,
                     *                       "mart_total": 2224.5,
                     *                       "metric": "montant"
                     *                     },
                     *                     "message": "Chiffre d'affaires : total du data mart 2 224.50 = total du fait fct_ventes sur le même périmètre.",
                     *                     "status": "ok"
                     *                   },
                     *                   {
                     *                     "code": "unknown_member",
                     *                     "details": {
                     *                       "dimension": "produit",
                     *                       "rows": 0,
                     *                       "share": 0
                     *                     },
                     *                     "message": "Toutes les lignes sont rattachées à un membre de produit.",
                     *                     "status": "ok"
                     *                   }
                     *                 ],
                     *                 "insight": {
                     *                   "alt": "Barres de chiffre d'affaires par produit sur T1 2024, triées, 10 produits.",
                     *                   "axis": "libelle",
                     *                   "axis_label": "Produit",
                     *                   "details": [
                     *                     "Les trois premiers : Plaid tricoté, Théière en fonte, Jardinière."
                     *                   ],
                     *                   "format": "currency",
                     *                   "metric": "montant",
                     *                   "metric_label": "Chiffre d'affaires",
                     *                   "others": 0,
                     *                   "points": [
                     *                     {
                     *                       "label": "Plaid tricoté",
                     *                       "value": 599
                     *                     },
                     *                     {
                     *                       "label": "Théière en fonte",
                     *                       "value": 450
                     *                     }
                     *                   ],
                     *                   "ranking": [],
                     *                   "sentence": "Chiffre d'affaires sur T1 2024 : 2 224,50 € au total sur 10 produits. Plaid tricoté arrive en tête avec 599,00 € (27 %). Les trois premiers en font 63 %.",
                     *                   "series": [],
                     *                   "total": 2224.5,
                     *                   "unit": null,
                     *                   "visual": "bars"
                     *                 },
                     *                 "pseudonymized": [],
                     *                 "row_count": 10,
                     *                 "rows": [
                     *                   {
                     *                     "libelle": "Plaid tricoté",
                     *                     "montant": 599
                     *                   },
                     *                   {
                     *                     "libelle": "Théière en fonte",
                     *                     "montant": 450
                     *                   }
                     *                 ]
                     *               },
                     *               "proposed": null,
                     *               "refines": true,
                     *               "refusal": null,
                     *               "selected": [
                     *                 "metric:montant",
                     *                 "metric:nb_commandes"
                     *               ],
                     *               "spec": {
                     *                 "axes": [
                     *                   "produit.libelle"
                     *                 ],
                     *                 "filters": [],
                     *                 "limit": null,
                     *                 "metrics": [
                     *                   "montant"
                     *                 ],
                     *                 "name": "chiffre_d_affaires_par_produit_2024",
                     *                 "order_by": [],
                     *                 "period": {
                     *                   "end": "2024-03-31",
                     *                   "label": "T1 2024",
                     *                   "start": "2024-01-01"
                     *                 },
                     *                 "time_dimension": "date_commande",
                     *                 "time_grain": null
                     *               },
                     *               "sql": "with base as (\n\n    select\n        produit.libelle as libelle,\n        produit.produit_key as _key_libelle,\n        produit.categorie as _place_libelle,\n        f.montant as _m_montant\n    from \"fct_ventes\" as f\n    left join \"dim_produit\" as produit\n        on produit.produit_key = f.produit_key\n    left join \"dim_date\" as date_commande\n        on date_commande.date_key = f.date_commande_key\n    …",
                     *               "status": "previewed",
                     *               "summary": "Chiffre d'affaires par produit, sur T1 2024 (date de commande).",
                     *               "summary_parts": [
                     *                 {
                     *                   "term": {
                     *                     "current": 0,
                     *                     "index": 0,
                     *                     "kind": "metric",
                     *                     "options": [
                     *                       "Chiffre d'affaires",
                     *                       "Quantité vendue"
                     *                     ],
                     *                     "question": "Quelle mesure ?"
                     *                   },
                     *                   "text": "Chiffre d'affaires"
                     *                 },
                     *                 {
                     *                   "term": null,
                     *                   "text": " "
                     *                 }
                     *               ],
                     *               "version": 3
                     *             },
                     *             {
                     *               "answer": null,
                     *               "clarification": null,
                     *               "context_tokens": 181,
                     *               "created_at": "2026-11-16T16:17:50.912710Z",
                     *               "effective": "Quantité vendue",
                     *               "error": null,
                     *               "instruction": "Chiffre d'affaires → Quantité vendue",
                     *               "job_id": "668f863fef364caa86bc488736279464",
                     *               "kind": "correction",
                     *               "llm": null,
                     *               "option_counts": [],
                     *               "path": "parser",
                     *               "preview": {
                     *                 "columns": [
                     *                   {
                     *                     "additivity": null,
                     *                     "detail": "",
                     *                     "format": null,
                     *                     "kind": "axis",
                     *                     "label": "Produit",
                     *                     "name": "libelle",
                     *                     "pii": null,
                     *                     "ref": "attribute:produit.libelle",
                     *                     "unit": null
                     *                   },
                     *                   {
                     *                     "additivity": "additive",
                     *                     "detail": "Nombre d'unités (quantité vendue) sur la période.",
                     *                     "format": "integer",
                     *                     "kind": "metric",
                     *                     "label": "Quantité vendue",
                     *                     "name": "quantite",
                     *                     "pii": null,
                     *                     "ref": "metric:quantite",
                     *                     "unit": "unités"
                     *                   }
                     *                 ],
                     *                 "controls": [
                     *                   {
                     *                     "code": "reconciliation",
                     *                     "details": {
                     *                       "fact_total": 72,
                     *                       "mart_total": 72,
                     *                       "metric": "quantite"
                     *                     },
                     *                     "message": "Quantité vendue : total du data mart 72.00 = total du fait fct_ventes sur le même périmètre.",
                     *                     "status": "ok"
                     *                   },
                     *                   {
                     *                     "code": "unknown_member",
                     *                     "details": {
                     *                       "dimension": "produit",
                     *                       "rows": 0,
                     *                       "share": 0
                     *                     },
                     *                     "message": "Toutes les lignes sont rattachées à un membre de produit.",
                     *                     "status": "ok"
                     *                   }
                     *                 ],
                     *                 "insight": {
                     *                   "alt": "Barres de quantité vendue par produit sur T1 2024, triées, 10 produits.",
                     *                   "axis": "libelle",
                     *                   "axis_label": "Produit",
                     *                   "details": [
                     *                     "Les trois premiers : Jardinière, Plaid tricoté, Théière en fonte."
                     *                   ],
                     *                   "format": "integer",
                     *                   "metric": "quantite",
                     *                   "metric_label": "Quantité vendue",
                     *                   "others": 0,
                     *                   "points": [
                     *                     {
                     *                       "label": "Jardinière",
                     *                       "value": 11
                     *                     },
                     *                     {
                     *                       "label": "Plaid tricoté",
                     *                       "value": 10
                     *                     }
                     *                   ],
                     *                   "ranking": [],
                     *                   "sentence": "Quantité vendue sur T1 2024 : 72 unités au total sur 10 produits. Jardinière arrive en tête avec 11 unités (15 %). Les trois premiers en font 43 %.",
                     *                   "series": [],
                     *                   "total": 72,
                     *                   "unit": "unités",
                     *                   "visual": "bars"
                     *                 },
                     *                 "pseudonymized": [],
                     *                 "row_count": 10,
                     *                 "rows": [
                     *                   {
                     *                     "libelle": "Jardinière",
                     *                     "quantite": 11
                     *                   },
                     *                   {
                     *                     "libelle": "Plaid tricoté",
                     *                     "quantite": 10
                     *                   }
                     *                 ]
                     *               },
                     *               "proposed": {
                     *                 "axes": [
                     *                   "produit.libelle"
                     *                 ],
                     *                 "filters": [],
                     *                 "limit": null,
                     *                 "metrics": [
                     *                   "quantite"
                     *                 ],
                     *                 "name": "chiffre_d_affaires_par_produit_2024",
                     *                 "order_by": [],
                     *                 "period": {
                     *                   "end": "2024-03-31",
                     *                   "label": "T1 2024",
                     *                   "start": "2024-01-01"
                     *                 },
                     *                 "time_dimension": "date_commande",
                     *                 "time_grain": null
                     *               },
                     *               "refines": true,
                     *               "refusal": null,
                     *               "selected": [
                     *                 "metric:montant",
                     *                 "metric:quantite"
                     *               ],
                     *               "spec": {
                     *                 "axes": [
                     *                   "produit.libelle"
                     *                 ],
                     *                 "filters": [],
                     *                 "limit": null,
                     *                 "metrics": [
                     *                   "quantite"
                     *                 ],
                     *                 "name": "chiffre_d_affaires_par_produit_2024",
                     *                 "order_by": [],
                     *                 "period": {
                     *                   "end": "2024-03-31",
                     *                   "label": "T1 2024",
                     *                   "start": "2024-01-01"
                     *                 },
                     *                 "time_dimension": "date_commande",
                     *                 "time_grain": null
                     *               },
                     *               "sql": "with base as (\n\n    select\n        produit.libelle as libelle,\n        produit.produit_key as _key_libelle,\n        produit.categorie as _place_libelle,\n        f.quantite as _m_quantite\n    from \"fct_ventes\" as f\n    left join \"dim_produit\" as produit\n        on produit.produit_key = f.produit_key\n    left join \"dim_date\" as date_commande\n        on date_commande.date_key = f.date_commande_key\n  …",
                     *               "status": "previewed",
                     *               "summary": "Quantité vendue par produit, sur T1 2024 (date de commande).",
                     *               "summary_parts": [
                     *                 {
                     *                   "term": {
                     *                     "current": 0,
                     *                     "index": 0,
                     *                     "kind": "metric",
                     *                     "options": [
                     *                       "Quantité vendue",
                     *                       "Chiffre d'affaires"
                     *                     ],
                     *                     "question": "Quelle mesure ?"
                     *                   },
                     *                   "text": "Quantité vendue"
                     *                 },
                     *                 {
                     *                   "term": null,
                     *                   "text": " "
                     *                 }
                     *               ],
                     *               "version": 4
                     *             }
                     *           ],
                     *           "model_columns": [],
                     *           "model_sql": null,
                     *           "model_summary": null,
                     *           "owner_email": "analyste@demo.forja.local",
                     *           "owner_id": "81b75f55a5eb48578949d60caacf078c",
                     *           "owner_unmasked": false,
                     *           "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *           "publish_error": null,
                     *           "publish_job_id": null,
                     *           "published_at": null,
                     *           "published_name": null,
                     *           "published_table_id": null,
                     *           "question": "Les ventes par produit en 2024",
                     *           "rejected_by": null,
                     *           "rejection_reason": null,
                     *           "semantic_version": 3,
                     *           "status": "previewed",
                     *           "updated_at": "2026-11-16T16:17:51.370473Z",
                     *           "validated_at": null
                     *         },
                     *         {
                     *           "approved_at": null,
                     *           "approved_by": null,
                     *           "approved_by_email": null,
                     *           "bindings": {},
                     *           "created_at": "2026-11-16T16:17:20.976125Z",
                     *           "destination": null,
                     *           "exports": [
                     *             {
                     *               "format": "parquet",
                     *               "path": "e14c1bf236b74a0fb46565e86398681d/exports/mart_quantite_vendue_par_categorie.parquet",
                     *               "rows": 4,
                     *               "table": "mart_quantite_vendue_par_categorie"
                     *             },
                     *             {
                     *               "format": "csv",
                     *               "path": "e14c1bf236b74a0fb46565e86398681d/exports/mart_quantite_vendue_par_categorie.csv",
                     *               "rows": 4,
                     *               "table": "mart_quantite_vendue_par_categorie"
                     *             }
                     *           ],
                     *           "id": "cd06985e6a1144aa9cc564c1f6ce2c8f",
                     *           "iterations": [
                     *             {
                     *               "answer": null,
                     *               "clarification": null,
                     *               "context_tokens": 244,
                     *               "created_at": "2026-11-16T16:17:20.976125Z",
                     *               "effective": "Quantité vendue et prix moyen par catégorie de produit",
                     *               "error": null,
                     *               "instruction": "Quantité vendue et prix moyen par catégorie de produit",
                     *               "job_id": "75292f721ad741369895c62b0d53b89f",
                     *               "kind": "question",
                     *               "llm": null,
                     *               "option_counts": [],
                     *               "path": "parser",
                     *               "preview": {
                     *                 "columns": [
                     *                   {
                     *                     "additivity": null,
                     *                     "detail": "Produit",
                     *                     "format": null,
                     *                     "kind": "axis",
                     *                     "label": "Catégorie",
                     *                     "name": "categorie",
                     *                     "pii": null,
                     *                     "ref": "attribute:produit.categorie",
                     *                     "unit": null
                     *                   },
                     *                   {
                     *                     "additivity": "additive",
                     *                     "detail": "Nombre d'unités (quantité vendue) sur la période.",
                     *                     "format": "integer",
                     *                     "kind": "metric",
                     *                     "label": "Quantité vendue",
                     *                     "name": "quantite",
                     *                     "pii": null,
                     *                     "ref": "metric:quantite",
                     *                     "unit": "unités"
                     *                   }
                     *                 ],
                     *                 "controls": [
                     *                   {
                     *                     "code": "reconciliation",
                     *                     "details": {
                     *                       "fact_total": 182,
                     *                       "mart_total": 182,
                     *                       "metric": "quantite"
                     *                     },
                     *                     "message": "Quantité vendue : total du data mart 182.00 = total du fait fct_ventes sur le même périmètre.",
                     *                     "status": "ok"
                     *                   },
                     *                   {
                     *                     "code": "reconciliation",
                     *                     "details": {
                     *                       "metric": "prix_moyen"
                     *                     },
                     *                     "message": "Prix moyen unitaire n'est pas additive (sum(montant) / sum(quantite)) : son total ne se compare pas ligne à ligne, il est recalculé à chaque niveau.",
                     *                     "status": "info"
                     *                   }
                     *                 ],
                     *                 "insight": {
                     *                   "alt": "Barres de quantité vendue par catégorie, triées, 4 catégories.",
                     *                   "axis": "categorie",
                     *                   "axis_label": "Catégorie",
                     *                   "details": [
                     *                     "Les trois premiers : maison, cuisine, jardin."
                     *                   ],
                     *                   "format": "integer",
                     *                   "metric": "quantite",
                     *                   "metric_label": "Quantité vendue",
                     *                   "others": 0,
                     *                   "points": [
                     *                     {
                     *                       "label": "maison",
                     *                       "value": 69
                     *                     },
                     *                     {
                     *                       "label": "cuisine",
                     *                       "value": 62
                     *                     }
                     *                   ],
                     *                   "ranking": [],
                     *                   "sentence": "Quantité vendue : 182 unités au total sur 4 catégories. Maison arrive en tête avec 69 unités (38 %). Les trois premiers en font 99 %.",
                     *                   "series": [],
                     *                   "total": 182,
                     *                   "unit": "unités",
                     *                   "visual": "bars"
                     *                 },
                     *                 "pseudonymized": [],
                     *                 "row_count": 4,
                     *                 "rows": [
                     *                   {
                     *                     "categorie": "maison",
                     *                     "prix_moyen": 35.1,
                     *                     "quantite": 69
                     *                   },
                     *                   {
                     *                     "categorie": "cuisine",
                     *                     "prix_moyen": 24.21,
                     *                     "quantite": 62
                     *                   }
                     *                 ]
                     *               },
                     *               "proposed": null,
                     *               "refines": false,
                     *               "refusal": null,
                     *               "selected": [
                     *                 "metric:quantite",
                     *                 "metric:prix_moyen"
                     *               ],
                     *               "spec": {
                     *                 "axes": [
                     *                   "produit.categorie"
                     *                 ],
                     *                 "filters": [],
                     *                 "limit": null,
                     *                 "metrics": [
                     *                   "quantite",
                     *                   "prix_moyen"
                     *                 ],
                     *                 "name": "quantite_vendue_par_categorie",
                     *                 "order_by": [],
                     *                 "period": null,
                     *                 "time_dimension": null,
                     *                 "time_grain": null
                     *               },
                     *               "sql": "with base as (\n\n    select\n        produit.categorie as categorie,\n        f.quantite as _m_quantite,\n        f.montant as _m_montant\n    from \"fct_ventes\" as f\n    left join \"dim_produit\" as produit\n        on produit.produit_key = f.produit_key\n\n)\n\nselect\n    categorie,\n    sum(_m_quantite) as quantite,\n    round(cast(sum(_m_montant) as double) / nullif(sum(_m_quantite), 0), 2) as prix_moyen\nfro…",
                     *               "status": "previewed",
                     *               "summary": "Quantité vendue et prix moyen unitaire par catégorie.",
                     *               "summary_parts": [
                     *                 {
                     *                   "term": {
                     *                     "current": 0,
                     *                     "index": 0,
                     *                     "kind": "metric",
                     *                     "options": [
                     *                       "Quantité vendue",
                     *                       "Chiffre d'affaires"
                     *                     ],
                     *                     "question": "Quelle mesure ?"
                     *                   },
                     *                   "text": "Quantité vendue"
                     *                 },
                     *                 {
                     *                   "term": null,
                     *                   "text": " et "
                     *                 }
                     *               ],
                     *               "version": 1
                     *             }
                     *           ],
                     *           "model_columns": [
                     *             {
                     *               "additivity": null,
                     *               "detail": "Produit",
                     *               "format": null,
                     *               "kind": "axis",
                     *               "label": "Catégorie",
                     *               "name": "categorie",
                     *               "pii": null,
                     *               "ref": "attribute:produit.categorie",
                     *               "unit": null
                     *             },
                     *             {
                     *               "additivity": "additive",
                     *               "detail": "Nombre d'unités (quantité vendue) sur la période.",
                     *               "format": "integer",
                     *               "kind": "metric",
                     *               "label": "Quantité vendue",
                     *               "name": "quantite",
                     *               "pii": null,
                     *               "ref": "metric:quantite",
                     *               "unit": "unités"
                     *             }
                     *           ],
                     *           "model_sql": "-- Data mart requested by analyste@demo.forja.local: Quantité vendue et prix moyen par catégorie de produit\n-- Quantité vendue et prix moyen unitaire par catégorie.\n-- Generated by Forja from mart request cd06985e6a1144aa9cc564c1f6ce2c8f v1.\n-- Do not edit: this file is regenerated on each build.\n\n{{ config(materialized='table') }}\n\nwith base as (\n\n    select\n        produit.categorie as categorie…",
                     *           "model_summary": "Quantité vendue et prix moyen unitaire par catégorie.",
                     *           "owner_email": "analyste@demo.forja.local",
                     *           "owner_id": "81b75f55a5eb48578949d60caacf078c",
                     *           "owner_unmasked": false,
                     *           "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *           "publish_error": null,
                     *           "publish_job_id": "b224e082af124d0696fd00e4f91b1d53",
                     *           "published_at": "2026-11-16T16:17:34.156552Z",
                     *           "published_name": "mart_quantite_vendue_par_categorie",
                     *           "published_table_id": "75485cbeb14d4bfda3ea5aa84836cc17",
                     *           "question": "Quantité vendue et prix moyen par catégorie de produit",
                     *           "rejected_by": null,
                     *           "rejection_reason": null,
                     *           "semantic_version": 1,
                     *           "status": "published",
                     *           "updated_at": "2026-11-16T16:17:34.156552Z",
                     *           "validated_at": "2026-11-16T16:17:21.546023Z"
                     *         }
                     *       ],
                     *       "limit": 50,
                     *       "offset": 0,
                     *       "total": 3
                     *     }
                     */
                    "application/json": components["schemas"]["MartRequestPage"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_mart_request_projects__project_id__mart_requests_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["MartQuestion"];
            };
        };
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "mart_request": {
                     *         "approved_at": null,
                     *         "approved_by": null,
                     *         "approved_by_email": null,
                     *         "bindings": {},
                     *         "created_at": "2026-11-16T16:18:04.555475Z",
                     *         "destination": null,
                     *         "exports": [],
                     *         "id": "16b74fff9b924ec39790c9bd38e3ff29",
                     *         "iterations": [
                     *           {
                     *             "answer": null,
                     *             "clarification": null,
                     *             "context_tokens": 220,
                     *             "created_at": "2026-11-16T16:18:04.555475Z",
                     *             "effective": "Panier moyen par segment",
                     *             "error": null,
                     *             "instruction": "Panier moyen par segment",
                     *             "job_id": "0540ad352e654ecdad8e2147f57fdc41",
                     *             "kind": "question",
                     *             "llm": null,
                     *             "option_counts": [],
                     *             "path": "parser",
                     *             "preview": {
                     *               "columns": [
                     *                 {
                     *                   "additivity": null,
                     *                   "detail": "Client",
                     *                   "format": null,
                     *                   "kind": "axis",
                     *                   "label": "Segment",
                     *                   "name": "segment",
                     *                   "pii": null,
                     *                   "ref": "attribute:client.segment",
                     *                   "unit": null
                     *                 },
                     *                 {
                     *                   "additivity": "non_additive",
                     *                   "detail": "Chiffre d'affaires divisé par le nombre de commandes",
                     *                   "format": "currency",
                     *                   "kind": "metric",
                     *                   "label": "Panier moyen",
                     *                   "name": "panier_moyen",
                     *                   "pii": null,
                     *                   "ref": "metric:panier_moyen",
                     *                   "unit": null
                     *                 }
                     *               ],
                     *               "controls": [
                     *                 {
                     *                   "code": "reconciliation",
                     *                   "details": {
                     *                     "metric": "panier_moyen"
                     *                   },
                     *                   "message": "Panier moyen n'est pas additive (sum(montant) / count_distinct(id_commande)) : son total ne se compare pas ligne à ligne, il est recalculé à chaque niveau.",
                     *                   "status": "info"
                     *                 },
                     *                 {
                     *                   "code": "unknown_member",
                     *                   "details": {
                     *                     "dimension": "client",
                     *                     "rows": 4,
                     *                     "share": 0.0506
                     *                   },
                     *                   "message": "4 ligne(s) du fait sur 79 (5.1%) rattachée(s) au membre inconnu de client : elles apparaissent sous « Inconnu » ou une valeur vide.",
                     *                   "status": "warning"
                     *                 }
                     *               ],
                     *               "insight": {
                     *                 "alt": "Barres de panier moyen par segment, triées, 3 segments.",
                     *                 "axis": "segment",
                     *                 "axis_label": "Segment",
                     *                 "details": [
                     *                   "Sur 3 segments."
                     *                 ],
                     *                 "format": "currency",
                     *                 "metric": "panier_moyen",
                     *                 "metric_label": "Panier moyen",
                     *                 "others": 0,
                     *                 "points": [
                     *                   {
                     *                     "label": "professionnel",
                     *                     "value": 136.12
                     *                   },
                     *                   {
                     *                     "label": "particulier",
                     *                     "value": 125.24
                     *                   }
                     *                 ],
                     *                 "ranking": [],
                     *                 "sentence": "Panier moyen : professionnel arrive en tête avec 136,12 €.",
                     *                 "series": [],
                     *                 "total": null,
                     *                 "unit": null,
                     *                 "visual": "bars"
                     *               },
                     *               "pseudonymized": [],
                     *               "row_count": 3,
                     *               "rows": [
                     *                 {
                     *                   "panier_moyen": 136.12,
                     *                   "segment": "professionnel"
                     *                 },
                     *                 {
                     *                   "panier_moyen": 125.24,
                     *                   "segment": "particulier"
                     *                 }
                     *               ]
                     *             },
                     *             "proposed": null,
                     *             "refines": false,
                     *             "refusal": null,
                     *             "selected": [
                     *               "metric:panier_moyen",
                     *               "metric:montant"
                     *             ],
                     *             "spec": {
                     *               "axes": [
                     *                 "client.segment"
                     *               ],
                     *               "filters": [],
                     *               "limit": null,
                     *               "metrics": [
                     *                 "panier_moyen"
                     *               ],
                     *               "name": "panier_moyen_par_segment",
                     *               "order_by": [],
                     *               "period": null,
                     *               "time_dimension": null,
                     *               "time_grain": null
                     *             },
                     *             "sql": "with base as (\n\n    select\n        client.segment as segment,\n        f.montant as _m_montant,\n        f.id_commande as _m_nb_commandes\n    from \"fct_ventes\" as f\n    left join \"dim_client\" as client\n        on client.client_key = f.client_key\n\n)\n\nselect\n    segment,\n    round(cast(sum(_m_montant) as double) / nullif(count(distinct _m_nb_commandes), 0), 2) as panier_moyen\nfrom base\ngroup by segmen…",
                     *             "status": "previewed",
                     *             "summary": "Panier moyen par segment.",
                     *             "summary_parts": [
                     *               {
                     *                 "term": {
                     *                   "current": 0,
                     *                   "index": 0,
                     *                   "kind": "metric",
                     *                   "options": [
                     *                     "Panier moyen",
                     *                     "Quantité vendue"
                     *                   ],
                     *                   "question": "Quelle mesure ?"
                     *                 },
                     *                 "text": "Panier moyen"
                     *               },
                     *               {
                     *                 "term": null,
                     *                 "text": " "
                     *               }
                     *             ],
                     *             "version": 1
                     *           }
                     *         ],
                     *         "model_columns": [],
                     *         "model_sql": null,
                     *         "model_summary": null,
                     *         "owner_email": "analyste@demo.forja.local",
                     *         "owner_id": "81b75f55a5eb48578949d60caacf078c",
                     *         "owner_unmasked": false,
                     *         "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *         "publish_error": null,
                     *         "publish_job_id": null,
                     *         "published_at": null,
                     *         "published_name": null,
                     *         "published_table_id": null,
                     *         "question": "Panier moyen par segment",
                     *         "rejected_by": null,
                     *         "rejection_reason": null,
                     *         "semantic_version": 3,
                     *         "status": "previewed",
                     *         "updated_at": "2026-11-16T16:18:05.165053Z",
                     *         "validated_at": null
                     *       },
                     *       "run": {
                     *         "attempts": 0,
                     *         "cancel_requested": false,
                     *         "created_at": "2026-11-16T16:18:04.561504Z",
                     *         "created_by": "81b75f55a5eb48578949d60caacf078c",
                     *         "error": null,
                     *         "finished_at": null,
                     *         "id": "0540ad352e654ecdad8e2147f57fdc41",
                     *         "metrics": null,
                     *         "params": {
                     *           "chain": false,
                     *           "connection_id": null,
                     *           "csv_delimiter": null,
                     *           "formats": [
                     *             "parquet",
                     *             "csv"
                     *           ],
                     *           "full_refresh": false,
                     *           "mart_request_id": "16b74fff9b924ec39790c9bd38e3ff29",
                     *           "schedule_id": null,
                     *           "source_ids": null,
                     *           "trigger": "manual",
                     *           "type": "mart_request",
                     *           "upload_id": null,
                     *           "use_llm": false
                     *         },
                     *         "progress": null,
                     *         "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *         "result": null,
                     *         "started_at": null,
                     *         "status": "queued",
                     *         "type": "mart_request"
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["MartRequestRun"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_members_projects__project_id__members_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example [
                     *       {
                     *         "created_at": "2026-11-16T16:17:07.832886Z",
                     *         "email": "analyste@demo.forja.local",
                     *         "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *         "role": "analyst",
                     *         "user_id": "81b75f55a5eb48578949d60caacf078c"
                     *       },
                     *       {
                     *         "created_at": "2026-11-16T16:17:07.718834Z",
                     *         "email": "ingenieur@demo.forja.local",
                     *         "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *         "role": "engineer",
                     *         "user_id": "7a1723dd00c74a45bfcd68c654300df5"
                     *       }
                     *     ]
                     */
                    "application/json": components["schemas"]["Membership"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    set_member_role_projects__project_id__members__user_id__put: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                project_id: string;
                user_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["MembershipUpdate"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "created_at": "2026-11-16T16:17:34.772911Z",
                     *       "email": "nouveau@exemple.fr",
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "role": "engineer",
                     *       "user_id": "1a6f1e9f606342d788505fea82d833d2"
                     *     }
                     */
                    "application/json": components["schemas"]["Membership"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    remove_member_projects__project_id__members__user_id__delete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                project_id: string;
                user_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_relations_projects__project_id__relations_get: {
        parameters: {
            query?: {
                status?: components["schemas"]["RelationStatus"] | null;
            };
            header?: never;
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example [
                     *       {
                     *         "cardinality": "N-1",
                     *         "confidence": 0.963,
                     *         "created_at": "2026-11-16T16:16:52.010854Z",
                     *         "explanation": "94 % des valeurs de commandes.id_client existent dans clients.id_client ; noms identiques ; relation N-1 : plusieurs lignes de commandes pour une ligne de clients.",
                     *         "from_column": "id_client",
                     *         "from_distinct": 16,
                     *         "from_source": "commandes",
                     *         "from_source_id": "cbc1c339e4a54a8cb27f3fda8fe63b3c",
                     *         "from_table": "stg_commandes",
                     *         "id": "979cc813c0814153a0073113ab28ba87",
                     *         "inclusion_ratio": 0.9375,
                     *         "name_similarity": 1,
                     *         "origin": "detected",
                     *         "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *         "sample_size": 16,
                     *         "status": "confirmed",
                     *         "to_column": "id_client",
                     *         "to_source": "clients",
                     *         "to_source_id": "99bed70ff45e4edb83b99ad4850cdbee",
                     *         "to_table": "stg_clients",
                     *         "type_compatible": true,
                     *         "updated_at": "2026-11-16T16:16:53.053928Z"
                     *       },
                     *       {
                     *         "cardinality": "N-1",
                     *         "confidence": 0.95,
                     *         "created_at": "2026-11-16T16:16:52.674863Z",
                     *         "explanation": "92 % des valeurs de lignes_commande.code_produit existent dans produits.code_produit ; noms identiques ; relation N-1 : plusieurs lignes de lignes_commande pour une ligne de produits.",
                     *         "from_column": "code_produit",
                     *         "from_distinct": 12,
                     *         "from_source": "lignes_commande",
                     *         "from_source_id": "469fdc58a24644a99cb117cf3d212b39",
                     *         "from_table": "stg_lignes_commande",
                     *         "id": "a3904cb78fea4b57a98bce11d6f911e8",
                     *         "inclusion_ratio": 0.9167,
                     *         "name_similarity": 1,
                     *         "origin": "detected",
                     *         "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *         "sample_size": 12,
                     *         "status": "confirmed",
                     *         "to_column": "code_produit",
                     *         "to_source": "produits",
                     *         "to_source_id": "78de56c631074665bc8e629b3fa80644",
                     *         "to_table": "stg_produits",
                     *         "type_compatible": true,
                     *         "updated_at": "2026-11-16T16:16:53.069148Z"
                     *       }
                     *     ]
                     */
                    "application/json": components["schemas"]["Relation"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    add_relation_projects__project_id__relations_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RelationCreate"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "cardinality": "N-1",
                     *       "confidence": 1,
                     *       "created_at": "2026-11-16T16:17:38.414066Z",
                     *       "explanation": "Ajoutée manuellement. 94 % des valeurs de commandes.id_client existent dans clients.id_client ; noms identiques ; relation N-1 : plusieurs lignes de commandes pour une ligne de clients.",
                     *       "from_column": "id_client",
                     *       "from_distinct": 16,
                     *       "from_source": "commandes",
                     *       "from_source_id": "cbc1c339e4a54a8cb27f3fda8fe63b3c",
                     *       "from_table": "stg_commandes",
                     *       "id": "979cc813c0814153a0073113ab28ba87",
                     *       "inclusion_ratio": 0.9375,
                     *       "name_similarity": 1,
                     *       "origin": "manual",
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "sample_size": 16,
                     *       "status": "confirmed",
                     *       "to_column": "id_client",
                     *       "to_source": "clients",
                     *       "to_source_id": "99bed70ff45e4edb83b99ad4850cdbee",
                     *       "to_table": "stg_clients",
                     *       "type_compatible": true,
                     *       "updated_at": "2026-11-16T16:17:38.414066Z"
                     *     }
                     */
                    "application/json": components["schemas"]["Relation"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    detect_relations_projects__project_id__relations_detect_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example [
                     *       {
                     *         "cardinality": "N-1",
                     *         "confidence": 0.963,
                     *         "created_at": "2026-11-16T16:17:38.414066Z",
                     *         "explanation": "94 % des valeurs de commandes.id_client existent dans clients.id_client ; noms identiques ; relation N-1 : plusieurs lignes de commandes pour une ligne de clients.",
                     *         "from_column": "id_client",
                     *         "from_distinct": 16,
                     *         "from_source": "commandes",
                     *         "from_source_id": "cbc1c339e4a54a8cb27f3fda8fe63b3c",
                     *         "from_table": "stg_commandes",
                     *         "id": "979cc813c0814153a0073113ab28ba87",
                     *         "inclusion_ratio": 0.9375,
                     *         "name_similarity": 1,
                     *         "origin": "manual",
                     *         "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *         "sample_size": 16,
                     *         "status": "confirmed",
                     *         "to_column": "id_client",
                     *         "to_source": "clients",
                     *         "to_source_id": "99bed70ff45e4edb83b99ad4850cdbee",
                     *         "to_table": "stg_clients",
                     *         "type_compatible": true,
                     *         "updated_at": "2026-11-16T16:17:39.750477Z"
                     *       },
                     *       {
                     *         "cardinality": "N-1",
                     *         "confidence": 0.95,
                     *         "created_at": "2026-11-16T16:16:52.674863Z",
                     *         "explanation": "92 % des valeurs de lignes_commande.code_produit existent dans produits.code_produit ; noms identiques ; relation N-1 : plusieurs lignes de lignes_commande pour une ligne de produits.",
                     *         "from_column": "code_produit",
                     *         "from_distinct": 12,
                     *         "from_source": "lignes_commande",
                     *         "from_source_id": "469fdc58a24644a99cb117cf3d212b39",
                     *         "from_table": "stg_lignes_commande",
                     *         "id": "a3904cb78fea4b57a98bce11d6f911e8",
                     *         "inclusion_ratio": 0.9167,
                     *         "name_similarity": 1,
                     *         "origin": "detected",
                     *         "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *         "sample_size": 12,
                     *         "status": "confirmed",
                     *         "to_column": "code_produit",
                     *         "to_source": "produits",
                     *         "to_source_id": "78de56c631074665bc8e629b3fa80644",
                     *         "to_table": "stg_produits",
                     *         "type_compatible": true,
                     *         "updated_at": "2026-11-16T16:17:39.763646Z"
                     *       }
                     *     ]
                     */
                    "application/json": components["schemas"]["Relation"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_runs_projects__project_id__runs_get: {
        parameters: {
            query?: {
                limit?: number;
                offset?: number;
            };
            header?: never;
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "items": [
                     *         {
                     *           "attempts": 1,
                     *           "cancel_requested": false,
                     *           "created_at": "2026-11-16T16:17:42.452301Z",
                     *           "created_by": "7a1723dd00c74a45bfcd68c654300df5",
                     *           "error": null,
                     *           "finished_at": "2026-11-16T16:17:45.300286Z",
                     *           "id": "24200944d8e8403da98f9a7a26916f3b",
                     *           "metrics": {
                     *             "dbt_tests": null,
                     *             "duplicates_removed": 0,
                     *             "duration_seconds": 2.806,
                     *             "exports": [],
                     *             "llm_calls": [],
                     *             "loads": [],
                     *             "models": [],
                     *             "profiled_sources": 5,
                     *             "relations_detected": 0,
                     *             "rows_loaded": 0,
                     *             "rows_read": 0,
                     *             "rows_rejected": 0,
                     *             "rows_valid": 0,
                     *             "serving_path": null,
                     *             "sources": [],
                     *             "unknown_member_rows": []
                     *           },
                     *           "params": {
                     *             "chain": false,
                     *             "connection_id": null,
                     *             "csv_delimiter": null,
                     *             "formats": [
                     *               "parquet",
                     *               "csv"
                     *             ],
                     *             "full_refresh": false,
                     *             "mart_request_id": null,
                     *             "schedule_id": null,
                     *             "source_ids": null,
                     *             "trigger": "manual",
                     *             "type": "profile",
                     *             "upload_id": null,
                     *             "use_llm": false
                     *           },
                     *           "progress": {
                     *             "done": [
                     *               "1f7c6724515c4fdc8d6547928843299d",
                     *               "99bed70ff45e4edb83b99ad4850cdbee"
                     *             ],
                     *             "failed": [],
                     *             "message": "profilage de produits",
                     *             "percent": 100,
                     *             "running": [],
                     *             "step": "profile",
                     *             "updated_at": "2026-11-16T16:17:45.292141Z"
                     *           },
                     *           "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *           "result": null,
                     *           "started_at": "2026-11-16T16:17:42.476491Z",
                     *           "status": "succeeded",
                     *           "type": "profile"
                     *         },
                     *         {
                     *           "attempts": 1,
                     *           "cancel_requested": false,
                     *           "created_at": "2026-11-16T16:17:41.306057Z",
                     *           "created_by": "7a1723dd00c74a45bfcd68c654300df5",
                     *           "error": null,
                     *           "finished_at": "2026-11-16T16:17:41.805634Z",
                     *           "id": "0a26907c5f974bdea3461c5847f8ff37",
                     *           "metrics": {
                     *             "dbt_tests": null,
                     *             "duplicates_removed": 0,
                     *             "duration_seconds": 0.432,
                     *             "exports": [],
                     *             "llm_calls": [],
                     *             "loads": [],
                     *             "models": [],
                     *             "profiled_sources": 0,
                     *             "relations_detected": 0,
                     *             "rows_loaded": 0,
                     *             "rows_read": 0,
                     *             "rows_rejected": 0,
                     *             "rows_valid": 0,
                     *             "serving_path": null,
                     *             "sources": [],
                     *             "unknown_member_rows": []
                     *           },
                     *           "params": {
                     *             "chain": false,
                     *             "connection_id": null,
                     *             "csv_delimiter": null,
                     *             "formats": [
                     *               "parquet",
                     *               "csv"
                     *             ],
                     *             "full_refresh": false,
                     *             "mart_request_id": null,
                     *             "schedule_id": null,
                     *             "source_ids": null,
                     *             "trigger": "manual",
                     *             "type": "gold_proposal",
                     *             "upload_id": null,
                     *             "use_llm": true
                     *           },
                     *           "progress": {
                     *             "done": [],
                     *             "failed": [],
                     *             "message": "validation de la proposition",
                     *             "percent": 100,
                     *             "running": [],
                     *             "step": "validation",
                     *             "updated_at": "2026-11-16T16:17:41.791190Z"
                     *           },
                     *           "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *           "result": {
                     *             "alternative": {
                     *               "based_on": 3,
                     *               "issues": [],
                     *               "model": {
                     *                 "date_dimension": {
                     *                   "enabled": true,
                     *                   "explanation": "Dimension date générée : un jour par ligne de la plus ancienne à la plus récente date des faits, avec année, trimestre, mois, semaine et jour en français, et un membre inconnu (-1)."
                     *                 },
                     *                 "dimensions": [
                     *                   {
                     *                     "attributes": [
                     *                       {
                     *                         "column": "nom",
                     *                         "description": "",
                     *                         "name": "nom",
                     *                         "pii_treatment": null
                     *                       },
                     *                       {
                     *                         "column": "prenom",
                     *                         "description": "",
                     *                         "name": "prenom",
                     *                         "pii_treatment": null
                     *                       }
                     *                     ],
                     *                     "explanation": "Dimension issue de clients : une ligne par id_client et par version, clé de substitution client_key (empreinte déterministe de la clé naturelle), membre « inconnu » (-1) pour les clés absentes des faits. Historisée en SCD2 (valid_from, valid_to, is_current) : chaque changement d'attribut crée une nouvelle version et les faits pointent vers la version valide à leur date.",
                     *                     "extracted": false,
                     *                     "latest_by": null,
                     *                     "lookups": [],
                     *                     "name": "dim_client",
                     *                     "natural_key": [
                     *                       "id_client"
                     *                     ],
                     *                     "scd": "scd2",
                     *                     "source": "clients",
                     *                     "surrogate_key": "client_key"
                     *                   },
                     *                   {
                     *                     "attributes": [
                     *                       {
                     *                         "column": "libelle",
                     *                         "description": "",
                     *                         "name": "libelle",
                     *                         "pii_treatment": null
                     *                       },
                     *                       {
                     *                         "column": "categorie",
                     *                         "description": "",
                     *                         "name": "categorie",
                     *                         "pii_treatment": null
                     *                       }
                     *                     ],
                     *                     "explanation": "Dimension issue de produits : une ligne par code_produit, clé de substitution produit_key (empreinte déterministe de la clé naturelle), membre « inconnu » (-1) pour les clés absentes des faits. SCD1 : les attributs sont écrasés par leur dernière valeur (aucun changement observé entre les versions de la source).",
                     *                     "extracted": false,
                     *                     "latest_by": null,
                     *                     "lookups": [],
                     *                     "name": "dim_produit",
                     *                     "natural_key": [
                     *                       "code_produit"
                     *                     ],
                     *                     "scd": "scd1",
                     *                     "source": "produits",
                     *                     "surrogate_key": "produit_key"
                     *                   }
                     *                 ],
                     *                 "facts": [
                     *                   {
                     *                     "date_keys": [
                     *                       {
                     *                         "column": "date_commande",
                     *                         "explanation": "date_commande_key (commande) → dim_date (clé AAAAMMJJ) à partir de commandes.date_commande, au jour. Date principale du fait.",
                     *                         "grain": "day",
                     *                         "name": "date_commande_key",
                     *                         "role": "commande",
                     *                         "source": "commandes"
                     *                       }
                     *                     ],
                     *                     "degenerate_dimensions": [
                     *                       {
                     *                         "column": "id_commande",
                     *                         "name": "id_commande",
                     *                         "source": "lignes_commande"
                     *                       },
                     *                       {
                     *                         "column": "num_ligne",
                     *                         "name": "num_ligne",
                     *                         "source": "lignes_commande"
                     *                       }
                     *                     ],
                     *                     "explanation": "Fait au grain une ligne par ligne de commande (id_commande, num_ligne) (id_commande, num_ligne). Enrichi par commandes le long de relations N-1, sans démultiplication. Les clés étrangères sans correspondance sont rattachées au membre inconnu (-1) : aucune ligne de fait n'est perdue.",
                     *                     "foreign_keys": [
                     *                       {
                     *                         "column": "code_produit",
                     *                         "dimension": "dim_produit",
                     *                         "explanation": "produit_key → dim_produit via la relation confirmée lignes_commande.code_produit → produits.code_produit.",
                     *                         "name": "produit_key",
                     *                         "relation_id": "a3904cb78fea4b57a98bce11d6f911e8",
                     *                         "source": "lignes_commande"
                     *                       },
                     *                       {
                     *                         "column": "id_client",
                     *                         "dimension": "dim_client",
                     *                         "explanation": "client_key → dim_client via la relation confirmée commandes.id_client → clients.id_client.",
                     *                         "name": "client_key",
                     *                         "relation_id": "979cc813c0814153a0073113ab28ba87",
                     *                         "source": "commandes"
                     *                       }
                     *                     ],
                     *                     "grain": [
                     *                       "id_commande",
                     *                       "num_ligne"
                     *                     ],
                     *                     "grain_description": "une ligne par ligne de commande (id_commande, num_ligne)",
                     *                     "joins": [
                     *                       {
                     *                         "explanation": "commandes joint via lignes_commande.id_commande → commandes.id_commande : une seule ligne de commandes par ligne du fait.",
                     *                         "from_column": "id_commande",
                     *                         "from_source": "lignes_commande",
                     *                         "source": "commandes",
                     *                         "to_column": "id_commande"
                     *                       }
                     *                     ],
                     *                     "measures": [
                     *                       {
                     *                         "aggregation": "sum",
                     *                         "description": "",
                     *                         "explanation": "quantite = quantite, agrégée par somme par défaut.",
                     *                         "expression": "quantite",
                     *                         "name": "quantite"
                     *                       },
                     *                       {
                     *                         "aggregation": "none",
                     *                         "description": "",
                     *                         "explanation": "prix_unitaire = prix_unitaire, agrégée par aucune (valeur unitaire non additive) par défaut.",
                     *                         "expression": "prix_unitaire",
                     *                         "name": "prix_unitaire"
                     *                       }
                     *                     ],
                     *                     "name": "fct_ventes",
                     *                     "primary_date": "date_commande_key",
                     *                     "source": "lignes_commande"
                     *                   }
                     *                 ]
                     *               },
                     *               "origin": "llm:ollama/qwen3.5:9b",
                     *               "warnings": []
                     *             },
                     *             "based_on": 3,
                     *             "errors": 0,
                     *             "origin": "llm:ollama/qwen3.5:9b",
                     *             "warnings": []
                     *           },
                     *           "started_at": "2026-11-16T16:17:41.355546Z",
                     *           "status": "succeeded",
                     *           "type": "gold_proposal"
                     *         }
                     *       ],
                     *       "limit": 50,
                     *       "offset": 0,
                     *       "total": 9
                     *     }
                     */
                    "application/json": components["schemas"]["RunPage"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_run_projects__project_id__runs_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RunRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "attempts": 1,
                     *       "cancel_requested": false,
                     *       "created_at": "2026-11-16T16:18:11.829162Z",
                     *       "created_by": "c48c0711f7af4235962235ef002d1c85",
                     *       "error": null,
                     *       "finished_at": "2026-11-16T16:18:15.079118Z",
                     *       "id": "b7083397b09a4e8f9d5dc459923fb2c4",
                     *       "metrics": {
                     *         "dbt_tests": null,
                     *         "duplicates_removed": 0,
                     *         "duration_seconds": 3.175,
                     *         "exports": [
                     *           {
                     *             "format": "parquet",
                     *             "path": "e14c1bf236b74a0fb46565e86398681d/exports/dim_client.parquet",
                     *             "rows": 21,
                     *             "table": "dim_client"
                     *           },
                     *           {
                     *             "format": "csv",
                     *             "path": "e14c1bf236b74a0fb46565e86398681d/exports/dim_client.csv",
                     *             "rows": 21,
                     *             "table": "dim_client"
                     *           }
                     *         ],
                     *         "llm_calls": [],
                     *         "loads": [],
                     *         "models": [],
                     *         "profiled_sources": 0,
                     *         "relations_detected": 0,
                     *         "rows_loaded": 0,
                     *         "rows_read": 0,
                     *         "rows_rejected": 0,
                     *         "rows_valid": 0,
                     *         "serving_path": "e14c1bf236b74a0fb46565e86398681d/serving/demo_e_commerce.duckdb",
                     *         "sources": [],
                     *         "unknown_member_rows": []
                     *       },
                     *       "params": {
                     *         "chain": false,
                     *         "connection_id": null,
                     *         "csv_delimiter": null,
                     *         "formats": [
                     *           "parquet",
                     *           "csv"
                     *         ],
                     *         "full_refresh": false,
                     *         "mart_request_id": null,
                     *         "schedule_id": null,
                     *         "source_ids": null,
                     *         "trigger": "manual",
                     *         "type": "export",
                     *         "upload_id": null,
                     *         "use_llm": false
                     *       },
                     *       "progress": null,
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "result": null,
                     *       "started_at": "2026-11-16T16:18:11.885673Z",
                     *       "status": "succeeded",
                     *       "type": "export"
                     *     }
                     */
                    "application/json": components["schemas"]["Job"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_schedules_projects__project_id__schedules_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "schedules": [
                     *         {
                     *           "created_at": "2026-11-16T16:18:09.813600Z",
                     *           "created_by": "7a1723dd00c74a45bfcd68c654300df5",
                     *           "description": "Toutes les heures",
                     *           "enabled": true,
                     *           "id": "2afc8932606e4867b65edb5549f27dc7",
                     *           "last_job_id": null,
                     *           "last_run_at": null,
                     *           "last_status": null,
                     *           "next_run_at": "2026-11-16T17:00:00Z",
                     *           "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *           "spec": {
                     *             "cron": null,
                     *             "hour": 6,
                     *             "kind": "hourly",
                     *             "minute": 0,
                     *             "weekdays": [
                     *               0
                     *             ]
                     *           },
                     *           "target_id": "cf941a1c0c194712911cf904ba9a5864",
                     *           "target_type": "source",
                     *           "text": "toutes les heures",
                     *           "timezone": "Europe/Paris",
                     *           "updated_at": "2026-11-16T16:18:09.813600Z"
                     *         },
                     *         {
                     *           "created_at": "2026-11-16T16:18:09.689265Z",
                     *           "created_by": "7a1723dd00c74a45bfcd68c654300df5",
                     *           "description": "Tous les jours à 06:00",
                     *           "enabled": true,
                     *           "id": "4982712266ed4d338f9558a32ff1b36c",
                     *           "last_job_id": null,
                     *           "last_run_at": null,
                     *           "last_status": null,
                     *           "next_run_at": "2026-11-17T05:00:00Z",
                     *           "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *           "spec": {
                     *             "cron": null,
                     *             "hour": 6,
                     *             "kind": "daily",
                     *             "minute": 0,
                     *             "weekdays": [
                     *               0
                     *             ]
                     *           },
                     *           "target_id": "5fc30999ac9f40afb1a7099620220d12",
                     *           "target_type": "connection",
                     *           "text": "tous les jours à 6 h",
                     *           "timezone": "Europe/Paris",
                     *           "updated_at": "2026-11-16T16:18:09.689265Z"
                     *         }
                     *       ],
                     *       "timezone": "Europe/Paris"
                     *     }
                     */
                    "application/json": components["schemas"]["ProjectSchedules"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    interpret_schedule_projects__project_id__schedules_interpret_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ScheduleParseRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "cron": "30 6 * * 1,2,3,4,5",
                     *       "description": "Du lundi au vendredi à 06:30",
                     *       "next_runs": [
                     *         "2026-11-17T05:30:00Z",
                     *         "2026-11-18T05:30:00Z"
                     *       ],
                     *       "spec": {
                     *         "cron": null,
                     *         "hour": 6,
                     *         "kind": "weekly",
                     *         "minute": 30,
                     *         "weekdays": [
                     *           0,
                     *           1
                     *         ]
                     *       },
                     *       "text": "du lundi au vendredi à 6 h 30",
                     *       "timezone": "Europe/Paris"
                     *     }
                     */
                    "application/json": components["schemas"]["ScheduleInterpretation"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_semantic_layer_projects__project_id__semantic_layer_get: {
        parameters: {
            query?: {
                version?: number | null;
            };
            header?: never;
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "created_at": "2026-11-16T16:17:07.402818Z",
                     *       "created_by": null,
                     *       "default_time_dimension": "date_commande",
                     *       "dimensions": [
                     *         {
                     *           "attributes": [
                     *             {
                     *               "column": "code_produit",
                     *               "data_type": "text",
                     *               "description": "",
                     *               "facts": [],
                     *               "filterable": true,
                     *               "hidden": false,
                     *               "label": "Code produit",
                     *               "name": "code_produit",
                     *               "pii": null,
                     *               "synonyms": []
                     *             },
                     *             {
                     *               "column": "libelle",
                     *               "data_type": "text",
                     *               "description": "",
                     *               "facts": [],
                     *               "filterable": true,
                     *               "hidden": false,
                     *               "label": "Lib elle",
                     *               "name": "libelle",
                     *               "pii": null,
                     *               "synonyms": [
                     *                 "produit",
                     *                 "article"
                     *               ]
                     *             }
                     *           ],
                     *           "bridge": null,
                     *           "column": null,
                     *           "description": "",
                     *           "display_attribute": "libelle",
                     *           "fact": "fct_ventes",
                     *           "fact_key": "produit_key",
                     *           "hidden": false,
                     *           "hierarchies": [
                     *             {
                     *               "label": "Catalogue",
                     *               "levels": [
                     *                 "categorie",
                     *                 "libelle"
                     *               ],
                     *               "name": "catalogue"
                     *             }
                     *           ],
                     *           "historized": false,
                     *           "kind": "standard",
                     *           "label": "Produit",
                     *           "links": [],
                     *           "name": "produit",
                     *           "primary": false,
                     *           "synonyms": [
                     *             "produit",
                     *             "article"
                     *           ],
                     *           "table": "dim_produit",
                     *           "table_key": "produit_key",
                     *           "time_level": null
                     *         },
                     *         {
                     *           "attributes": [
                     *             {
                     *               "column": "id_client",
                     *               "data_type": "text",
                     *               "description": "",
                     *               "facts": [],
                     *               "filterable": true,
                     *               "hidden": false,
                     *               "label": "Identifiant",
                     *               "name": "id_client",
                     *               "pii": null,
                     *               "synonyms": [
                     *                 "identifiant",
                     *                 "identifiant du client"
                     *               ]
                     *             },
                     *             {
                     *               "column": "nom",
                     *               "data_type": "text",
                     *               "description": "",
                     *               "facts": [],
                     *               "filterable": false,
                     *               "hidden": false,
                     *               "label": "Nom",
                     *               "name": "nom",
                     *               "pii": "last_name",
                     *               "synonyms": []
                     *             }
                     *           ],
                     *           "bridge": null,
                     *           "column": null,
                     *           "description": "",
                     *           "display_attribute": "id_client",
                     *           "fact": "fct_ventes",
                     *           "fact_key": "client_key",
                     *           "hidden": false,
                     *           "hierarchies": [],
                     *           "historized": false,
                     *           "kind": "standard",
                     *           "label": "Client",
                     *           "links": [],
                     *           "name": "client",
                     *           "primary": false,
                     *           "synonyms": [
                     *             "client",
                     *             "acheteur"
                     *           ],
                     *           "table": "dim_client",
                     *           "table_key": "client_key",
                     *           "time_level": null
                     *         }
                     *       ],
                     *       "gold_plan_version": 1,
                     *       "id": "08a22125a20646438d94c844ddff5211",
                     *       "metrics": [
                     *         {
                     *           "additivity": "additive",
                     *           "aggregation": "sum",
                     *           "column": "quantite",
                     *           "default": false,
                     *           "denominator": null,
                     *           "description": "Nombre d'unités (quantité vendue) sur la période.",
                     *           "entity": null,
                     *           "fact": "fct_ventes",
                     *           "format": "integer",
                     *           "formula": "sum(quantite)",
                     *           "hidden": false,
                     *           "kind": "aggregate",
                     *           "label": "Quantité vendue",
                     *           "name": "quantite",
                     *           "non_additive_dimensions": [],
                     *           "numerator": null,
                     *           "parts": [],
                     *           "synonyms": [
                     *             "quantité",
                     *             "quantité vendue"
                     *           ],
                     *           "technical": false,
                     *           "unit": "unités"
                     *         },
                     *         {
                     *           "additivity": "additive",
                     *           "aggregation": "sum",
                     *           "column": "montant",
                     *           "default": true,
                     *           "denominator": null,
                     *           "description": "Chiffre d'affaires cumulé sur la période (montant, devise non précisée).",
                     *           "entity": null,
                     *           "fact": "fct_ventes",
                     *           "format": "currency",
                     *           "formula": "sum(montant)",
                     *           "hidden": false,
                     *           "kind": "aggregate",
                     *           "label": "Chiffre d'affaires",
                     *           "name": "montant",
                     *           "non_additive_dimensions": [],
                     *           "numerator": null,
                     *           "parts": [],
                     *           "synonyms": [
                     *             "chiffre d'affaires",
                     *             "CA"
                     *           ],
                     *           "technical": false,
                     *           "unit": null
                     *         }
                     *       ],
                     *       "overrides": [],
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "version": 1
                     *     }
                     */
                    "application/json": components["schemas"]["SemanticLayer"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    patch_semantic_layer_projects__project_id__semantic_layer_patch: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SemanticPatch"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "created_at": "2026-11-16T16:17:47.683766Z",
                     *       "created_by": "7a1723dd00c74a45bfcd68c654300df5",
                     *       "default_time_dimension": "date_commande",
                     *       "dimensions": [
                     *         {
                     *           "attributes": [
                     *             {
                     *               "column": "code_produit",
                     *               "data_type": "text",
                     *               "description": "",
                     *               "facts": [],
                     *               "filterable": true,
                     *               "hidden": false,
                     *               "label": "Code produit",
                     *               "name": "code_produit",
                     *               "pii": null,
                     *               "synonyms": []
                     *             },
                     *             {
                     *               "column": "libelle",
                     *               "data_type": "text",
                     *               "description": "",
                     *               "facts": [],
                     *               "filterable": true,
                     *               "hidden": false,
                     *               "label": "Lib elle",
                     *               "name": "libelle",
                     *               "pii": null,
                     *               "synonyms": [
                     *                 "produit",
                     *                 "article"
                     *               ]
                     *             }
                     *           ],
                     *           "bridge": null,
                     *           "column": null,
                     *           "description": "",
                     *           "display_attribute": "libelle",
                     *           "fact": "fct_ventes",
                     *           "fact_key": "produit_key",
                     *           "hidden": false,
                     *           "hierarchies": [
                     *             {
                     *               "label": "Catalogue",
                     *               "levels": [
                     *                 "categorie",
                     *                 "libelle"
                     *               ],
                     *               "name": "catalogue"
                     *             }
                     *           ],
                     *           "historized": false,
                     *           "kind": "standard",
                     *           "label": "Produit",
                     *           "links": [],
                     *           "name": "produit",
                     *           "primary": false,
                     *           "synonyms": [
                     *             "produit",
                     *             "article"
                     *           ],
                     *           "table": "dim_produit",
                     *           "table_key": "produit_key",
                     *           "time_level": null
                     *         },
                     *         {
                     *           "attributes": [
                     *             {
                     *               "column": "id_client",
                     *               "data_type": "text",
                     *               "description": "",
                     *               "facts": [],
                     *               "filterable": true,
                     *               "hidden": false,
                     *               "label": "Identifiant",
                     *               "name": "id_client",
                     *               "pii": null,
                     *               "synonyms": [
                     *                 "identifiant",
                     *                 "identifiant du client"
                     *               ]
                     *             },
                     *             {
                     *               "column": "nom",
                     *               "data_type": "text",
                     *               "description": "",
                     *               "facts": [],
                     *               "filterable": false,
                     *               "hidden": false,
                     *               "label": "Nom",
                     *               "name": "nom",
                     *               "pii": "last_name",
                     *               "synonyms": []
                     *             }
                     *           ],
                     *           "bridge": null,
                     *           "column": null,
                     *           "description": "",
                     *           "display_attribute": "id_client",
                     *           "fact": "fct_ventes",
                     *           "fact_key": "client_key",
                     *           "hidden": false,
                     *           "hierarchies": [],
                     *           "historized": false,
                     *           "kind": "standard",
                     *           "label": "Client",
                     *           "links": [],
                     *           "name": "client",
                     *           "primary": false,
                     *           "synonyms": [
                     *             "client",
                     *             "acheteur"
                     *           ],
                     *           "table": "dim_client",
                     *           "table_key": "client_key",
                     *           "time_level": null
                     *         }
                     *       ],
                     *       "gold_plan_version": 1,
                     *       "id": "8c184c862a97400f8b1d56aea3ddb6a1",
                     *       "metrics": [
                     *         {
                     *           "additivity": "additive",
                     *           "aggregation": "sum",
                     *           "column": "quantite",
                     *           "default": false,
                     *           "denominator": null,
                     *           "description": "Nombre d'unités (quantité vendue) sur la période.",
                     *           "entity": null,
                     *           "fact": "fct_ventes",
                     *           "format": "integer",
                     *           "formula": "sum(quantite)",
                     *           "hidden": false,
                     *           "kind": "aggregate",
                     *           "label": "Quantité vendue",
                     *           "name": "quantite",
                     *           "non_additive_dimensions": [],
                     *           "numerator": null,
                     *           "parts": [],
                     *           "synonyms": [
                     *             "quantité",
                     *             "quantité vendue"
                     *           ],
                     *           "technical": false,
                     *           "unit": "unités"
                     *         },
                     *         {
                     *           "additivity": "additive",
                     *           "aggregation": "sum",
                     *           "column": "montant",
                     *           "default": true,
                     *           "denominator": null,
                     *           "description": "Chiffre d'affaires cumulé sur la période (montant, devise non précisée).",
                     *           "entity": null,
                     *           "fact": "fct_ventes",
                     *           "format": "currency",
                     *           "formula": "sum(montant)",
                     *           "hidden": false,
                     *           "kind": "aggregate",
                     *           "label": "Chiffre d'affaires",
                     *           "name": "montant",
                     *           "non_additive_dimensions": [],
                     *           "numerator": null,
                     *           "parts": [],
                     *           "synonyms": [
                     *             "chiffre d'affaires",
                     *             "CA"
                     *           ],
                     *           "technical": false,
                     *           "unit": null
                     *         }
                     *       ],
                     *       "overrides": [
                     *         {
                     *           "add_synonyms": [
                     *             "recettes"
                     *           ],
                     *           "description": null,
                     *           "hidden": null,
                     *           "label": null,
                     *           "synonyms": null,
                     *           "target": "metric:montant",
                     *           "updated_at": "2026-11-16T16:17:47.605486Z",
                     *           "updated_by": "7a1723dd00c74a45bfcd68c654300df5"
                     *         }
                     *       ],
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "version": 2
                     *     }
                     */
                    "application/json": components["schemas"]["SemanticLayer"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    regenerate_projects__project_id__semantic_layer_regenerate_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "created_at": "2026-11-16T16:17:07.402818Z",
                     *       "created_by": null,
                     *       "default_time_dimension": "date_commande",
                     *       "dimensions": [
                     *         {
                     *           "attributes": [
                     *             {
                     *               "column": "code_produit",
                     *               "data_type": "text",
                     *               "description": "",
                     *               "facts": [],
                     *               "filterable": true,
                     *               "hidden": false,
                     *               "label": "Code produit",
                     *               "name": "code_produit",
                     *               "pii": null,
                     *               "synonyms": []
                     *             },
                     *             {
                     *               "column": "libelle",
                     *               "data_type": "text",
                     *               "description": "",
                     *               "facts": [],
                     *               "filterable": true,
                     *               "hidden": false,
                     *               "label": "Lib elle",
                     *               "name": "libelle",
                     *               "pii": null,
                     *               "synonyms": [
                     *                 "produit",
                     *                 "article"
                     *               ]
                     *             }
                     *           ],
                     *           "bridge": null,
                     *           "column": null,
                     *           "description": "",
                     *           "display_attribute": "libelle",
                     *           "fact": "fct_ventes",
                     *           "fact_key": "produit_key",
                     *           "hidden": false,
                     *           "hierarchies": [
                     *             {
                     *               "label": "Catalogue",
                     *               "levels": [
                     *                 "categorie",
                     *                 "libelle"
                     *               ],
                     *               "name": "catalogue"
                     *             }
                     *           ],
                     *           "historized": false,
                     *           "kind": "standard",
                     *           "label": "Produit",
                     *           "links": [],
                     *           "name": "produit",
                     *           "primary": false,
                     *           "synonyms": [
                     *             "produit",
                     *             "article"
                     *           ],
                     *           "table": "dim_produit",
                     *           "table_key": "produit_key",
                     *           "time_level": null
                     *         },
                     *         {
                     *           "attributes": [
                     *             {
                     *               "column": "id_client",
                     *               "data_type": "text",
                     *               "description": "",
                     *               "facts": [],
                     *               "filterable": true,
                     *               "hidden": false,
                     *               "label": "Identifiant",
                     *               "name": "id_client",
                     *               "pii": null,
                     *               "synonyms": [
                     *                 "identifiant",
                     *                 "identifiant du client"
                     *               ]
                     *             },
                     *             {
                     *               "column": "nom",
                     *               "data_type": "text",
                     *               "description": "",
                     *               "facts": [],
                     *               "filterable": false,
                     *               "hidden": false,
                     *               "label": "Nom",
                     *               "name": "nom",
                     *               "pii": "last_name",
                     *               "synonyms": []
                     *             }
                     *           ],
                     *           "bridge": null,
                     *           "column": null,
                     *           "description": "",
                     *           "display_attribute": "id_client",
                     *           "fact": "fct_ventes",
                     *           "fact_key": "client_key",
                     *           "hidden": false,
                     *           "hierarchies": [],
                     *           "historized": false,
                     *           "kind": "standard",
                     *           "label": "Client",
                     *           "links": [],
                     *           "name": "client",
                     *           "primary": false,
                     *           "synonyms": [
                     *             "client",
                     *             "acheteur"
                     *           ],
                     *           "table": "dim_client",
                     *           "table_key": "client_key",
                     *           "time_level": null
                     *         }
                     *       ],
                     *       "gold_plan_version": 1,
                     *       "id": "08a22125a20646438d94c844ddff5211",
                     *       "metrics": [
                     *         {
                     *           "additivity": "additive",
                     *           "aggregation": "sum",
                     *           "column": "quantite",
                     *           "default": false,
                     *           "denominator": null,
                     *           "description": "Nombre d'unités (quantité vendue) sur la période.",
                     *           "entity": null,
                     *           "fact": "fct_ventes",
                     *           "format": "integer",
                     *           "formula": "sum(quantite)",
                     *           "hidden": false,
                     *           "kind": "aggregate",
                     *           "label": "Quantité vendue",
                     *           "name": "quantite",
                     *           "non_additive_dimensions": [],
                     *           "numerator": null,
                     *           "parts": [],
                     *           "synonyms": [
                     *             "quantité",
                     *             "quantité vendue"
                     *           ],
                     *           "technical": false,
                     *           "unit": "unités"
                     *         },
                     *         {
                     *           "additivity": "additive",
                     *           "aggregation": "sum",
                     *           "column": "montant",
                     *           "default": true,
                     *           "denominator": null,
                     *           "description": "Chiffre d'affaires cumulé sur la période (montant, devise non précisée).",
                     *           "entity": null,
                     *           "fact": "fct_ventes",
                     *           "format": "currency",
                     *           "formula": "sum(montant)",
                     *           "hidden": false,
                     *           "kind": "aggregate",
                     *           "label": "Chiffre d'affaires",
                     *           "name": "montant",
                     *           "non_additive_dimensions": [],
                     *           "numerator": null,
                     *           "parts": [],
                     *           "synonyms": [
                     *             "chiffre d'affaires",
                     *             "CA"
                     *           ],
                     *           "technical": false,
                     *           "unit": null
                     *         }
                     *       ],
                     *       "overrides": [],
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "version": 1
                     *     }
                     */
                    "application/json": components["schemas"]["SemanticLayer"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_synonym_proposals_projects__project_id__semantic_layer_synonym_proposals_get: {
        parameters: {
            query?: {
                status?: ("pending" | "accepted" | "rejected") | null;
            };
            header?: never;
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example [
                     *       {
                     *         "created_at": "2026-11-16T16:17:47.729059Z",
                     *         "id": "8281e22423b5425f9e16de4668a730fa",
                     *         "mart_request_id": null,
                     *         "origin": "analyst",
                     *         "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *         "proposed_by": "81b75f55a5eb48578949d60caacf078c",
                     *         "reviewed_at": null,
                     *         "reviewed_by": null,
                     *         "status": "pending",
                     *         "synonym": "encaissements",
                     *         "target": "metric:montant"
                     *       }
                     *     ]
                     */
                    "application/json": components["schemas"]["SynonymProposal"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    propose_synonym_projects__project_id__semantic_layer_synonym_proposals_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SynonymProposalCreate"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "created_at": "2026-11-16T16:17:47.931100Z",
                     *       "id": "e9ce7d79bf9b401e830cf8e0fd24a619",
                     *       "mart_request_id": null,
                     *       "origin": "analyst",
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "proposed_by": "81b75f55a5eb48578949d60caacf078c",
                     *       "reviewed_at": null,
                     *       "reviewed_by": null,
                     *       "status": "pending",
                     *       "synonym": "cité",
                     *       "target": "attribute:client.ville"
                     *     }
                     */
                    "application/json": components["schemas"]["SynonymProposal"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_semantic_versions_projects__project_id__semantic_layer_versions_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example [
                     *       1
                     *     ]
                     */
                    "application/json": number[];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_sources_projects__project_id__sources_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example [
                     *       {
                     *         "bronze_path": "e14c1bf236b74a0fb46565e86398681d/bronze/catalogue/20261116T161736286762Z_v0001_catalogue.parquet",
                     *         "column_count": 5,
                     *         "columns": [
                     *           {
                     *             "name": "code_produit",
                     *             "technical": false,
                     *             "type": "VARCHAR"
                     *           },
                     *           {
                     *             "name": "libelle",
                     *             "technical": false,
                     *             "type": "VARCHAR"
                     *           }
                     *         ],
                     *         "delimiter": ";",
                     *         "encoding": "utf-8",
                     *         "format": "csv",
                     *         "id": "1f7c6724515c4fdc8d6547928843299d",
                     *         "ingested_at": "2026-11-16T16:17:36.286762Z",
                     *         "latest_version_id": "a6f3298c028d403797c56252e4a153eb",
                     *         "name": "catalogue",
                     *         "origin": null,
                     *         "original_filename": "catalogue.csv",
                     *         "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *         "quality_score": 100,
                     *         "row_count": 12,
                     *         "schema_drift": null,
                     *         "sheet_name": null,
                     *         "version": 1,
                     *         "warnings": []
                     *       },
                     *       {
                     *         "bronze_path": "e14c1bf236b74a0fb46565e86398681d/bronze/clients/20261116T161735069036Z_v0002_clients.parquet",
                     *         "column_count": 7,
                     *         "columns": [
                     *           {
                     *             "name": "id_client",
                     *             "technical": false,
                     *             "type": "VARCHAR"
                     *           },
                     *           {
                     *             "name": "nom",
                     *             "technical": false,
                     *             "type": "VARCHAR"
                     *           }
                     *         ],
                     *         "delimiter": ";",
                     *         "encoding": "cp1252",
                     *         "format": "csv",
                     *         "id": "99bed70ff45e4edb83b99ad4850cdbee",
                     *         "ingested_at": "2026-11-16T16:17:35.069036Z",
                     *         "latest_version_id": "0800c0771a27484f8138dda4e0e041f3",
                     *         "name": "clients",
                     *         "origin": null,
                     *         "original_filename": "clients.csv",
                     *         "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *         "quality_score": 100,
                     *         "row_count": 21,
                     *         "schema_drift": {
                     *           "added": [],
                     *           "has_drift": false,
                     *           "previous_version": 1,
                     *           "removed": [],
                     *           "type_changed": []
                     *         },
                     *         "sheet_name": null,
                     *         "version": 2,
                     *         "warnings": []
                     *       }
                     *     ]
                     */
                    "application/json": components["schemas"]["Source"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    upload_source_projects__project_id__sources_post: {
        parameters: {
            query?: {
                /** @description auto: new version of the source with the same logical name, or new source; new_source: always a new source; new_version: fail if no such source exists */
                mode?: components["schemas"]["IngestMode"];
                /** @description Source receiving the new version (implies new_version) */
                source_id?: string | null;
            };
            header?: never;
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "multipart/form-data": components["schemas"]["Body_upload_source_projects__project_id__sources_post"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example [
                     *       {
                     *         "bronze_path": "e14c1bf236b74a0fb46565e86398681d/bronze/catalogue/20261116T161736286762Z_v0001_catalogue.parquet",
                     *         "column_count": 5,
                     *         "columns": [
                     *           {
                     *             "name": "code_produit",
                     *             "technical": false,
                     *             "type": "VARCHAR"
                     *           },
                     *           {
                     *             "name": "libelle",
                     *             "technical": false,
                     *             "type": "VARCHAR"
                     *           }
                     *         ],
                     *         "delimiter": ";",
                     *         "encoding": "utf-8",
                     *         "format": "csv",
                     *         "id": "1f7c6724515c4fdc8d6547928843299d",
                     *         "ingested_at": "2026-11-16T16:17:36.286762Z",
                     *         "latest_version_id": "a6f3298c028d403797c56252e4a153eb",
                     *         "name": "catalogue",
                     *         "origin": null,
                     *         "original_filename": "catalogue.csv",
                     *         "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *         "quality_score": 100,
                     *         "row_count": 12,
                     *         "schema_drift": null,
                     *         "sheet_name": null,
                     *         "version": 1,
                     *         "warnings": []
                     *       }
                     *     ]
                     */
                    "application/json": components["schemas"]["Source"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_tables_projects__project_id__tables_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example [
                     *       {
                     *         "built_at": "2026-11-16T16:17:07.078307Z",
                     *         "columns": [
                     *           {
                     *             "name": "client_key",
                     *             "technical": false,
                     *             "type": "VARCHAR"
                     *           },
                     *           {
                     *             "name": "id_client",
                     *             "technical": false,
                     *             "type": "VARCHAR"
                     *           }
                     *         ],
                     *         "id": "2c831f10e8f4498ab9d719092b7861ec",
                     *         "last_run_id": "b9dbc7bad49742cf83d5cd9ecfe41c41",
                     *         "layer": "gold",
                     *         "name": "dim_client",
                     *         "owner_id": null,
                     *         "plan_version": 1,
                     *         "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *         "publish": true,
                     *         "rejected_count": 0,
                     *         "row_count": 21,
                     *         "source_id": null
                     *       },
                     *       {
                     *         "built_at": "2026-11-16T16:17:07.164213Z",
                     *         "columns": [
                     *           {
                     *             "name": "date_key",
                     *             "technical": false,
                     *             "type": "INTEGER"
                     *           },
                     *           {
                     *             "name": "date",
                     *             "technical": false,
                     *             "type": "DATE"
                     *           }
                     *         ],
                     *         "id": "e3a948b4a00d4f08a6778d6fa6022446",
                     *         "last_run_id": "b9dbc7bad49742cf83d5cd9ecfe41c41",
                     *         "layer": "gold",
                     *         "name": "dim_date",
                     *         "owner_id": null,
                     *         "plan_version": 1,
                     *         "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *         "publish": true,
                     *         "rejected_count": 0,
                     *         "row_count": 323,
                     *         "source_id": null
                     *       }
                     *     ]
                     */
                    "application/json": components["schemas"]["WarehouseTable"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_upload_projects__project_id__uploads_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                project_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UploadCreate"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "chunk_size": 8388608,
                     *       "created_at": "2026-11-16T16:18:11.463231Z",
                     *       "created_by": "7a1723dd00c74a45bfcd68c654300df5",
                     *       "error": null,
                     *       "expires_at": "2026-11-18T16:18:11.463231Z",
                     *       "filename": "gros.parquet",
                     *       "fingerprint": null,
                     *       "id": "ea1d1282f8e84a8aa73247a7ea690000",
                     *       "job_id": null,
                     *       "mode": "auto",
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "received": 0,
                     *       "size": 1000000000,
                     *       "source_id": null,
                     *       "status": "receiving",
                     *       "updated_at": "2026-11-16T16:18:11.463231Z"
                     *     }
                     */
                    "application/json": components["schemas"]["UploadSession"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_relation_relations__relation_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                relation_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "cardinality": "N-1",
                     *       "confidence": 0.963,
                     *       "created_at": "2026-11-16T16:16:52.010854Z",
                     *       "explanation": "94 % des valeurs de commandes.id_client existent dans clients.id_client ; noms identiques ; relation N-1 : plusieurs lignes de commandes pour une ligne de clients.",
                     *       "from_column": "id_client",
                     *       "from_distinct": 16,
                     *       "from_source": "commandes",
                     *       "from_source_id": "cbc1c339e4a54a8cb27f3fda8fe63b3c",
                     *       "from_table": "stg_commandes",
                     *       "id": "979cc813c0814153a0073113ab28ba87",
                     *       "inclusion_ratio": 0.9375,
                     *       "name_similarity": 1,
                     *       "origin": "detected",
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "sample_size": 16,
                     *       "status": "confirmed",
                     *       "to_column": "id_client",
                     *       "to_source": "clients",
                     *       "to_source_id": "99bed70ff45e4edb83b99ad4850cdbee",
                     *       "to_table": "stg_clients",
                     *       "type_compatible": true,
                     *       "updated_at": "2026-11-16T16:16:53.053928Z"
                     *     }
                     */
                    "application/json": components["schemas"]["Relation"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    confirm_relation_relations__relation_id__confirm_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                relation_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "cardinality": "N-1",
                     *       "confidence": 0.963,
                     *       "created_at": "2026-11-16T16:16:52.010854Z",
                     *       "explanation": "94 % des valeurs de commandes.id_client existent dans clients.id_client ; noms identiques ; relation N-1 : plusieurs lignes de commandes pour une ligne de clients.",
                     *       "from_column": "id_client",
                     *       "from_distinct": 16,
                     *       "from_source": "commandes",
                     *       "from_source_id": "cbc1c339e4a54a8cb27f3fda8fe63b3c",
                     *       "from_table": "stg_commandes",
                     *       "id": "979cc813c0814153a0073113ab28ba87",
                     *       "inclusion_ratio": 0.9375,
                     *       "name_similarity": 1,
                     *       "origin": "detected",
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "sample_size": 16,
                     *       "status": "confirmed",
                     *       "to_column": "id_client",
                     *       "to_source": "clients",
                     *       "to_source_id": "99bed70ff45e4edb83b99ad4850cdbee",
                     *       "to_table": "stg_clients",
                     *       "type_compatible": true,
                     *       "updated_at": "2026-11-16T16:17:38.162457Z"
                     *     }
                     */
                    "application/json": components["schemas"]["Relation"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    reject_relation_relations__relation_id__reject_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                relation_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "cardinality": "N-1",
                     *       "confidence": 0.963,
                     *       "created_at": "2026-11-16T16:16:52.010854Z",
                     *       "explanation": "94 % des valeurs de commandes.id_client existent dans clients.id_client ; noms identiques ; relation N-1 : plusieurs lignes de commandes pour une ligne de clients.",
                     *       "from_column": "id_client",
                     *       "from_distinct": 16,
                     *       "from_source": "commandes",
                     *       "from_source_id": "cbc1c339e4a54a8cb27f3fda8fe63b3c",
                     *       "from_table": "stg_commandes",
                     *       "id": "979cc813c0814153a0073113ab28ba87",
                     *       "inclusion_ratio": 0.9375,
                     *       "name_similarity": 1,
                     *       "origin": "detected",
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "sample_size": 16,
                     *       "status": "rejected",
                     *       "to_column": "id_client",
                     *       "to_source": "clients",
                     *       "to_source_id": "99bed70ff45e4edb83b99ad4850cdbee",
                     *       "to_table": "stg_clients",
                     *       "type_compatible": true,
                     *       "updated_at": "2026-11-16T16:17:38.109192Z"
                     *     }
                     */
                    "application/json": components["schemas"]["Relation"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_run_runs__run_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                run_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "attempts": 1,
                     *       "cancel_requested": false,
                     *       "created_at": "2026-11-16T16:17:42.452301Z",
                     *       "created_by": "7a1723dd00c74a45bfcd68c654300df5",
                     *       "error": null,
                     *       "finished_at": "2026-11-16T16:17:45.300286Z",
                     *       "id": "24200944d8e8403da98f9a7a26916f3b",
                     *       "metrics": {
                     *         "dbt_tests": null,
                     *         "duplicates_removed": 0,
                     *         "duration_seconds": 2.806,
                     *         "exports": [],
                     *         "llm_calls": [],
                     *         "loads": [],
                     *         "models": [],
                     *         "profiled_sources": 5,
                     *         "relations_detected": 0,
                     *         "rows_loaded": 0,
                     *         "rows_read": 0,
                     *         "rows_rejected": 0,
                     *         "rows_valid": 0,
                     *         "serving_path": null,
                     *         "sources": [],
                     *         "unknown_member_rows": []
                     *       },
                     *       "params": {
                     *         "chain": false,
                     *         "connection_id": null,
                     *         "csv_delimiter": null,
                     *         "formats": [
                     *           "parquet",
                     *           "csv"
                     *         ],
                     *         "full_refresh": false,
                     *         "mart_request_id": null,
                     *         "schedule_id": null,
                     *         "source_ids": null,
                     *         "trigger": "manual",
                     *         "type": "profile",
                     *         "upload_id": null,
                     *         "use_llm": false
                     *       },
                     *       "progress": {
                     *         "done": [
                     *           "1f7c6724515c4fdc8d6547928843299d",
                     *           "99bed70ff45e4edb83b99ad4850cdbee"
                     *         ],
                     *         "failed": [],
                     *         "message": "profilage de produits",
                     *         "percent": 100,
                     *         "running": [],
                     *         "step": "profile",
                     *         "updated_at": "2026-11-16T16:17:45.292141Z"
                     *       },
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "result": null,
                     *       "started_at": "2026-11-16T16:17:42.476491Z",
                     *       "status": "succeeded",
                     *       "type": "profile"
                     *     }
                     */
                    "application/json": components["schemas"]["Job"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    cancel_run_runs__run_id__cancel_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                run_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "attempts": 0,
                     *       "cancel_requested": true,
                     *       "created_at": "2026-11-16T16:17:45.871610Z",
                     *       "created_by": null,
                     *       "error": "cancelled",
                     *       "finished_at": "2026-11-16T16:17:45.995490Z",
                     *       "id": "022aaf0c13c94055b5f1dcfe92dfebf3",
                     *       "metrics": null,
                     *       "params": {
                     *         "chain": false,
                     *         "connection_id": null,
                     *         "csv_delimiter": null,
                     *         "formats": [
                     *           "parquet",
                     *           "csv"
                     *         ],
                     *         "full_refresh": false,
                     *         "mart_request_id": null,
                     *         "schedule_id": null,
                     *         "source_ids": null,
                     *         "trigger": "manual",
                     *         "type": "export",
                     *         "upload_id": null,
                     *         "use_llm": false
                     *       },
                     *       "progress": null,
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "result": null,
                     *       "started_at": null,
                     *       "status": "cancelled",
                     *       "type": "export"
                     *     }
                     */
                    "application/json": components["schemas"]["Job"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_run_logs_runs__run_id__logs_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                run_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example [17:17:42] profile started
                     *     [17:17:42] [profile] profilage de catalogue
                     *     [17:17:43] catalogue v1: quality score 100.0, 0 PII column(s)
                     *     [17:17:43] [profile] profilage de clients
                     *     [17:17:43] clients v2: quality score 100.0, 3 PII column(s)
                     *     [17:17:43] [profile] profilage de commandes
                     *     [17:17:44] commandes v1: quality score 100.0, 0 PII column(s)
                     *     [17:17:44] [profile] profilage de lignes_commande
                     *     [17:17:44…
                     */
                    "text/plain": string;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_connector_settings_settings_connectors_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "allowed_hosts": [],
                     *       "editable": true,
                     *       "environment_hosts": [
                     *         "127.0.0.1"
                     *       ]
                     *     }
                     */
                    "application/json": components["schemas"]["ConnectorSettings"];
                };
            };
        };
    };
    put_connector_settings_settings_connectors_put: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ConnectorSettingsUpdate"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "allowed_hosts": [
                     *         "10.0.0.0/8",
                     *         "crm.interne"
                     *       ],
                     *       "editable": true,
                     *       "environment_hosts": [
                     *         "127.0.0.1"
                     *       ]
                     *     }
                     */
                    "application/json": components["schemas"]["ConnectorSettings"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_llm_settings_llm_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "default_model": "qwen3.5:9b",
                     *       "editable": false,
                     *       "keys": {
                     *         "anthropic": false,
                     *         "openai": false
                     *       },
                     *       "last_check": null,
                     *       "model": "qwen3.5:9b",
                     *       "ollama_base_url": "http://localhost:11434",
                     *       "provider": "ollama",
                     *       "source": "environment"
                     *     }
                     */
                    "application/json": components["schemas"]["LLMConfigView"];
                };
            };
        };
    };
    put_llm_settings_llm_put: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["LLMConfigUpdate"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "default_model": null,
                     *       "editable": true,
                     *       "keys": {
                     *         "anthropic": false,
                     *         "openai": false
                     *       },
                     *       "last_check": null,
                     *       "model": null,
                     *       "ollama_base_url": "http://localhost:11434",
                     *       "provider": "none",
                     *       "source": "saved"
                     *     }
                     */
                    "application/json": components["schemas"]["LLMConfigView"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    test_llm_settings_llm_test_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "checked_at": "2026-11-16T16:18:11.670179Z",
                     *       "duration_ms": 0,
                     *       "message": "Aucun fournisseur : les heuristiques de Forja sont utilisées.",
                     *       "model": null,
                     *       "ok": true,
                     *       "provider": "none"
                     *     }
                     */
                    "application/json": components["schemas"]["LLMCheck"];
                };
            };
        };
    };
    get_source_sources__source_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                source_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "bronze_path": "e14c1bf236b74a0fb46565e86398681d/bronze/clients/20261116T161735069036Z_v0002_clients.parquet",
                     *       "column_count": 7,
                     *       "columns": [
                     *         {
                     *           "name": "id_client",
                     *           "technical": false,
                     *           "type": "VARCHAR"
                     *         },
                     *         {
                     *           "name": "nom",
                     *           "technical": false,
                     *           "type": "VARCHAR"
                     *         }
                     *       ],
                     *       "delimiter": ";",
                     *       "encoding": "cp1252",
                     *       "format": "csv",
                     *       "id": "99bed70ff45e4edb83b99ad4850cdbee",
                     *       "ingested_at": "2026-11-16T16:17:35.069036Z",
                     *       "latest_version_id": "0800c0771a27484f8138dda4e0e041f3",
                     *       "name": "clients",
                     *       "origin": null,
                     *       "original_filename": "clients.csv",
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "quality_score": 100,
                     *       "row_count": 21,
                     *       "schema_drift": {
                     *         "added": [],
                     *         "has_drift": false,
                     *         "previous_version": 1,
                     *         "removed": [],
                     *         "type_changed": []
                     *       },
                     *       "sheet_name": null,
                     *       "version": 2,
                     *       "warnings": []
                     *     }
                     */
                    "application/json": components["schemas"]["Source"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_plan_sources__source_id__plan_get: {
        parameters: {
            query?: {
                version?: number | null;
            };
            header?: never;
            path: {
                source_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "based_on_source_version": 1,
                     *       "columns": [
                     *         {
                     *           "accepted_values": null,
                     *           "cast": {
                     *             "date_format": null,
                     *             "decimal_separator": null,
                     *             "false_values": [],
                     *             "leading_zeros": false,
                     *             "null_values": [],
                     *             "true_values": []
                     *           },
                     *           "description": "Texte. 0,0 % de valeurs nulles, 20 valeurs distinctes au profiling.",
                     *           "explanation": "Texte conservé. Espaces superflus retirés.",
                     *           "from_text": true,
                     *           "harmonize": {},
                     *           "included": true,
                     *           "inferred_type": "string",
                     *           "normalization": "collapse_whitespace",
                     *           "pii_level": null,
                     *           "pii_treatment": "none",
                     *           "pii_type": null,
                     *           "present_in_latest": true,
                     *           "rules": [
                     *             {
                     *               "enabled": true,
                     *               "explanation": "Clé primaire : les lignes sans valeur sont mises en quarantaine.",
                     *               "kind": "not_null"
                     *             }
                     *           ],
                     *           "sentinels": [],
                     *           "source_column": "id_client",
                     *           "source_type": "VARCHAR",
                     *           "stats": {
                     *             "distinct_count": 20,
                     *             "invalid_count": 0,
                     *             "match_ratio": 1,
                     *             "null_count": 0,
                     *             "null_pct": 0,
                     *             "row_count": 20
                     *           },
                     *           "target_column": "id_client",
                     *           "target_type": "varchar"
                     *         },
                     *         {
                     *           "accepted_values": null,
                     *           "cast": {
                     *             "date_format": null,
                     *             "decimal_separator": null,
                     *             "false_values": [],
                     *             "leading_zeros": false,
                     *             "null_values": [],
                     *             "true_values": []
                     *           },
                     *           "description": "Texte. 0,0 % de valeurs nulles, 20 valeurs distinctes au profiling. Donnée personnelle : nom.",
                     *           "explanation": "Texte conservé. Espaces superflus retirés. Donnée personnelle (nom, confiance élevée) : en clair en Silver, pseudonymisée (HMAC-SHA256) dans serving et les exports.",
                     *           "from_text": true,
                     *           "harmonize": {},
                     *           "included": true,
                     *           "inferred_type": "string",
                     *           "normalization": "collapse_whitespace",
                     *           "pii_level": "high",
                     *           "pii_treatment": "hash",
                     *           "pii_type": "last_name",
                     *           "present_in_latest": true,
                     *           "rules": [],
                     *           "sentinels": [],
                     *           "source_column": "nom",
                     *           "source_type": "VARCHAR",
                     *           "stats": {
                     *             "distinct_count": 20,
                     *             "invalid_count": 0,
                     *             "match_ratio": 1,
                     *             "null_count": 0,
                     *             "null_pct": 0,
                     *             "row_count": 20
                     *           },
                     *           "target_column": "nom",
                     *           "target_type": "varchar"
                     *         }
                     *       ],
                     *       "created_at": "2026-11-16T16:16:33.989103Z",
                     *       "deduplication": {
                     *         "duplicate_rows": 0,
                     *         "enabled": true,
                     *         "explanation": "Déduplication exacte : aucun doublon au profiling, une seule occurrence conservée si des doublons apparaissent."
                     *       },
                     *       "id": "9a3c0298ed6544fa8360e82cd797f68c",
                     *       "model_name": "stg_clients",
                     *       "primary_key": {
                     *         "columns": [
                     *           "id_client"
                     *         ],
                     *         "conflicts": null,
                     *         "explanation": "Clé primaire retenue : id_client. Une ligne plus récente de même clé remplace l'ancienne. Si deux lignes d'un même lot ont la même clé : quand elles ne diffèrent que par des vides, la plus complète est gardée ; sinon toutes ses lignes vont en quarantaine.",
                     *         "quasi_unique": false,
                     *         "resolution": "quarantine"
                     *       },
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "reviews": {},
                     *       "source_id": "99bed70ff45e4edb83b99ad4850cdbee",
                     *       "source_name": "clients",
                     *       "status": "applied",
                     *       "summary": "7 colonne(s) publiée(s) sur 7, 2 règle(s) de validité, 3 colonne(s) personnelle(s). Clé primaire retenue : id_client. Une ligne plus récente de même clé remplace l'ancienne. Si deux lignes d'un même lot ont la même clé : quand elles ne diffèrent que par des vides, la plus complète est gardée ; sinon toutes ses lignes vont en quarantaine.",
                     *       "updated_at": "2026-11-16T16:16:51.317756Z",
                     *       "version": 1,
                     *       "warnings": []
                     *     }
                     */
                    "application/json": components["schemas"]["TransformationPlan"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    patch_plan_sources__source_id__plan_patch: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                source_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["PlanPatch"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "based_on_source_version": 1,
                     *       "columns": [
                     *         {
                     *           "accepted_values": null,
                     *           "cast": {
                     *             "date_format": null,
                     *             "decimal_separator": null,
                     *             "false_values": [],
                     *             "leading_zeros": false,
                     *             "null_values": [],
                     *             "true_values": []
                     *           },
                     *           "description": "Texte. 0,0 % de valeurs nulles, 20 valeurs distinctes au profiling.",
                     *           "explanation": "Texte conservé. Espaces superflus retirés.",
                     *           "from_text": true,
                     *           "harmonize": {},
                     *           "included": true,
                     *           "inferred_type": "string",
                     *           "normalization": "collapse_whitespace",
                     *           "pii_level": null,
                     *           "pii_treatment": "none",
                     *           "pii_type": null,
                     *           "present_in_latest": true,
                     *           "rules": [
                     *             {
                     *               "enabled": true,
                     *               "explanation": "Clé primaire : les lignes sans valeur sont mises en quarantaine.",
                     *               "kind": "not_null"
                     *             }
                     *           ],
                     *           "sentinels": [],
                     *           "source_column": "id_client",
                     *           "source_type": "VARCHAR",
                     *           "stats": {
                     *             "distinct_count": 20,
                     *             "invalid_count": 0,
                     *             "match_ratio": 1,
                     *             "null_count": 0,
                     *             "null_pct": 0,
                     *             "row_count": 20
                     *           },
                     *           "target_column": "id_client",
                     *           "target_type": "varchar"
                     *         },
                     *         {
                     *           "accepted_values": null,
                     *           "cast": {
                     *             "date_format": null,
                     *             "decimal_separator": null,
                     *             "false_values": [],
                     *             "leading_zeros": false,
                     *             "null_values": [],
                     *             "true_values": []
                     *           },
                     *           "description": "Texte. 0,0 % de valeurs nulles, 20 valeurs distinctes au profiling. Donnée personnelle : nom.",
                     *           "explanation": "Texte conservé. Espaces superflus retirés. Donnée personnelle (nom, confiance élevée) : en clair en Silver, pseudonymisée (HMAC-SHA256) dans serving et les exports.",
                     *           "from_text": true,
                     *           "harmonize": {},
                     *           "included": true,
                     *           "inferred_type": "string",
                     *           "normalization": "collapse_whitespace",
                     *           "pii_level": "high",
                     *           "pii_treatment": "hash",
                     *           "pii_type": "last_name",
                     *           "present_in_latest": true,
                     *           "rules": [],
                     *           "sentinels": [],
                     *           "source_column": "nom",
                     *           "source_type": "VARCHAR",
                     *           "stats": {
                     *             "distinct_count": 20,
                     *             "invalid_count": 0,
                     *             "match_ratio": 1,
                     *             "null_count": 0,
                     *             "null_pct": 0,
                     *             "row_count": 20
                     *           },
                     *           "target_column": "nom",
                     *           "target_type": "varchar"
                     *         }
                     *       ],
                     *       "created_at": "2026-11-16T16:16:33.989103Z",
                     *       "deduplication": {
                     *         "duplicate_rows": 0,
                     *         "enabled": true,
                     *         "explanation": "Déduplication exacte : aucun doublon au profiling, une seule occurrence conservée si des doublons apparaissent."
                     *       },
                     *       "id": "8f4480f1efbd4695b319d7c26679d42e",
                     *       "model_name": "stg_clients",
                     *       "primary_key": {
                     *         "columns": [
                     *           "id_client"
                     *         ],
                     *         "conflicts": null,
                     *         "explanation": "Clé primaire retenue : id_client. Une ligne plus récente de même clé remplace l'ancienne. Si deux lignes d'un même lot ont la même clé : quand elles ne diffèrent que par des vides, la plus complète est gardée ; sinon toutes ses lignes vont en quarantaine.",
                     *         "quasi_unique": false,
                     *         "resolution": "quarantine"
                     *       },
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "reviews": {},
                     *       "source_id": "99bed70ff45e4edb83b99ad4850cdbee",
                     *       "source_name": "clients",
                     *       "status": "draft",
                     *       "summary": "7 colonne(s) publiée(s) sur 7, 2 règle(s) de validité, 3 colonne(s) personnelle(s). Clé primaire retenue : id_client. Une ligne plus récente de même clé remplace l'ancienne. Si deux lignes d'un même lot ont la même clé : quand elles ne diffèrent que par des vides, la plus complète est gardée ; sinon toutes ses lignes vont en quarantaine.",
                     *       "updated_at": "2026-11-16T16:17:37.340452Z",
                     *       "version": 2,
                     *       "warnings": []
                     *     }
                     */
                    "application/json": components["schemas"]["TransformationPlan"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    approve_plan_sources__source_id__plan_approve_post: {
        parameters: {
            query?: {
                /** @description Version shown when approving; 409 if the plan has moved since */
                version?: number | null;
            };
            header?: never;
            path: {
                source_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "based_on_source_version": 1,
                     *       "columns": [
                     *         {
                     *           "accepted_values": null,
                     *           "cast": {
                     *             "date_format": null,
                     *             "decimal_separator": null,
                     *             "false_values": [],
                     *             "leading_zeros": false,
                     *             "null_values": [],
                     *             "true_values": []
                     *           },
                     *           "description": "Texte. 0,0 % de valeurs nulles, 20 valeurs distinctes au profiling.",
                     *           "explanation": "Texte conservé. Espaces superflus retirés.",
                     *           "from_text": true,
                     *           "harmonize": {},
                     *           "included": true,
                     *           "inferred_type": "string",
                     *           "normalization": "collapse_whitespace",
                     *           "pii_level": null,
                     *           "pii_treatment": "none",
                     *           "pii_type": null,
                     *           "present_in_latest": true,
                     *           "rules": [
                     *             {
                     *               "enabled": true,
                     *               "explanation": "Clé primaire : les lignes sans valeur sont mises en quarantaine.",
                     *               "kind": "not_null"
                     *             }
                     *           ],
                     *           "sentinels": [],
                     *           "source_column": "id_client",
                     *           "source_type": "VARCHAR",
                     *           "stats": {
                     *             "distinct_count": 20,
                     *             "invalid_count": 0,
                     *             "match_ratio": 1,
                     *             "null_count": 0,
                     *             "null_pct": 0,
                     *             "row_count": 20
                     *           },
                     *           "target_column": "id_client",
                     *           "target_type": "varchar"
                     *         },
                     *         {
                     *           "accepted_values": null,
                     *           "cast": {
                     *             "date_format": null,
                     *             "decimal_separator": null,
                     *             "false_values": [],
                     *             "leading_zeros": false,
                     *             "null_values": [],
                     *             "true_values": []
                     *           },
                     *           "description": "Texte. 0,0 % de valeurs nulles, 20 valeurs distinctes au profiling. Donnée personnelle : nom.",
                     *           "explanation": "Texte conservé. Espaces superflus retirés. Donnée personnelle (nom, confiance élevée) : en clair en Silver, pseudonymisée (HMAC-SHA256) dans serving et les exports.",
                     *           "from_text": true,
                     *           "harmonize": {},
                     *           "included": true,
                     *           "inferred_type": "string",
                     *           "normalization": "collapse_whitespace",
                     *           "pii_level": "high",
                     *           "pii_treatment": "hash",
                     *           "pii_type": "last_name",
                     *           "present_in_latest": true,
                     *           "rules": [],
                     *           "sentinels": [],
                     *           "source_column": "nom",
                     *           "source_type": "VARCHAR",
                     *           "stats": {
                     *             "distinct_count": 20,
                     *             "invalid_count": 0,
                     *             "match_ratio": 1,
                     *             "null_count": 0,
                     *             "null_pct": 0,
                     *             "row_count": 20
                     *           },
                     *           "target_column": "nom",
                     *           "target_type": "varchar"
                     *         }
                     *       ],
                     *       "created_at": "2026-11-16T16:16:33.989103Z",
                     *       "deduplication": {
                     *         "duplicate_rows": 0,
                     *         "enabled": true,
                     *         "explanation": "Déduplication exacte : aucun doublon au profiling, une seule occurrence conservée si des doublons apparaissent."
                     *       },
                     *       "id": "8f4480f1efbd4695b319d7c26679d42e",
                     *       "model_name": "stg_clients",
                     *       "primary_key": {
                     *         "columns": [
                     *           "id_client"
                     *         ],
                     *         "conflicts": null,
                     *         "explanation": "Clé primaire retenue : id_client. Une ligne plus récente de même clé remplace l'ancienne. Si deux lignes d'un même lot ont la même clé : quand elles ne diffèrent que par des vides, la plus complète est gardée ; sinon toutes ses lignes vont en quarantaine.",
                     *         "quasi_unique": false,
                     *         "resolution": "quarantine"
                     *       },
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "reviews": {
                     *         "cast:date_inscription": "validated",
                     *         "deduplicate": "validated",
                     *         "format:email:email_format": "validated",
                     *         "normalize:collapse_whitespace": "validated",
                     *         "normalize:lowercase": "validated",
                     *         "pii:email": "validated",
                     *         "pii:nom": "validated",
                     *         "pii:prénom": "validated",
                     *         "primary_key": "validated"
                     *       },
                     *       "source_id": "99bed70ff45e4edb83b99ad4850cdbee",
                     *       "source_name": "clients",
                     *       "status": "approved",
                     *       "summary": "7 colonne(s) publiée(s) sur 7, 2 règle(s) de validité, 3 colonne(s) personnelle(s). Clé primaire retenue : id_client. Une ligne plus récente de même clé remplace l'ancienne. Si deux lignes d'un même lot ont la même clé : quand elles ne diffèrent que par des vides, la plus complète est gardée ; sinon toutes ses lignes vont en quarantaine.",
                     *       "updated_at": "2026-11-16T16:17:37.614382Z",
                     *       "version": 2,
                     *       "warnings": []
                     *     }
                     */
                    "application/json": components["schemas"]["TransformationPlan"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_plan_review_sources__source_id__plan_review_get: {
        parameters: {
            query?: {
                version?: number | null;
            };
            header?: never;
            path: {
                source_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "pending": 9,
                     *       "plan_version": 2,
                     *       "rejected": 0,
                     *       "rules": [
                     *         {
                     *           "affected": 0,
                     *           "columns": [
                     *             "date_inscription"
                     *           ],
                     *           "confidence": "high",
                     *           "conflicts": null,
                     *           "decision": null,
                     *           "explanation": "Conversion en date au format JJ/MM/AAAA, aucune valeur invalide détectée.",
                     *           "id": "cast:date_inscription",
                     *           "kind": "cast",
                     *           "rejectable": true,
                     *           "resolution": null,
                     *           "title": "Convertir en date (JJ/MM/AAAA)"
                     *         },
                     *         {
                     *           "affected": null,
                     *           "columns": [
                     *             "id_client",
                     *             "nom"
                     *           ],
                     *           "confidence": "high",
                     *           "conflicts": null,
                     *           "decision": null,
                     *           "explanation": "Espaces en début et en fin retirés, espaces multiples ramenés à un seul.",
                     *           "id": "normalize:collapse_whitespace",
                     *           "kind": "normalize",
                     *           "rejectable": true,
                     *           "resolution": null,
                     *           "title": "Supprimer les espaces superflus"
                     *         }
                     *       ],
                     *       "source_id": "99bed70ff45e4edb83b99ad4850cdbee",
                     *       "status": "draft",
                     *       "validated": 0
                     *     }
                     */
                    "application/json": components["schemas"]["PlanReview"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    review_plan_sources__source_id__plan_review_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                source_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ReviewUpdate"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "pending": 0,
                     *       "plan_version": 2,
                     *       "rejected": 0,
                     *       "rules": [
                     *         {
                     *           "affected": 0,
                     *           "columns": [
                     *             "date_inscription"
                     *           ],
                     *           "confidence": "high",
                     *           "conflicts": null,
                     *           "decision": "validated",
                     *           "explanation": "Conversion en date au format JJ/MM/AAAA, aucune valeur invalide détectée.",
                     *           "id": "cast:date_inscription",
                     *           "kind": "cast",
                     *           "rejectable": true,
                     *           "resolution": null,
                     *           "title": "Convertir en date (JJ/MM/AAAA)"
                     *         },
                     *         {
                     *           "affected": null,
                     *           "columns": [
                     *             "id_client",
                     *             "nom"
                     *           ],
                     *           "confidence": "high",
                     *           "conflicts": null,
                     *           "decision": "validated",
                     *           "explanation": "Espaces en début et en fin retirés, espaces multiples ramenés à un seul.",
                     *           "id": "normalize:collapse_whitespace",
                     *           "kind": "normalize",
                     *           "rejectable": true,
                     *           "resolution": null,
                     *           "title": "Supprimer les espaces superflus"
                     *         }
                     *       ],
                     *       "source_id": "99bed70ff45e4edb83b99ad4850cdbee",
                     *       "status": "draft",
                     *       "validated": 9
                     *     }
                     */
                    "application/json": components["schemas"]["PlanReview"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_plan_samples_sources__source_id__plan_samples_get: {
        parameters: {
            query?: {
                version?: number | null;
            };
            header?: never;
            path: {
                source_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "columns": [
                     *         {
                     *           "column": "id_client",
                     *           "personal": false,
                     *           "target_column": "id_client",
                     *           "treatment": "none",
                     *           "values": [
                     *             {
                     *               "after": "CLI-0001",
                     *               "before": "CLI-0001",
                     *               "count": 1,
                     *               "invalid": false
                     *             },
                     *             {
                     *               "after": "CLI-0002",
                     *               "before": "CLI-0002",
                     *               "count": 1,
                     *               "invalid": false
                     *             }
                     *           ]
                     *         },
                     *         {
                     *           "column": "nom",
                     *           "personal": true,
                     *           "target_column": "nom",
                     *           "treatment": "hash",
                     *           "values": [
                     *             {
                     *               "after": "b72edabf327b2fb8887bae62ea7504ebf05b9390844b3354c300e1578f4edc59",
                     *               "before": "A***",
                     *               "count": 1,
                     *               "invalid": false
                     *             },
                     *             {
                     *               "after": "17f5352fea64e57c5537b237be88a91d41b326aaa17250cbfb22727e402f6714",
                     *               "before": "B***",
                     *               "count": 1,
                     *               "invalid": false
                     *             }
                     *           ]
                     *         }
                     *       ],
                     *       "plan_version": 2,
                     *       "sample_rows": 21,
                     *       "source_id": "99bed70ff45e4edb83b99ad4850cdbee"
                     *     }
                     */
                    "application/json": components["schemas"]["PlanSamples"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_plans_sources__source_id__plans_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                source_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example [
                     *       {
                     *         "based_on_source_version": 1,
                     *         "columns": [
                     *           {
                     *             "accepted_values": null,
                     *             "cast": {
                     *               "date_format": null,
                     *               "decimal_separator": null,
                     *               "false_values": [],
                     *               "leading_zeros": false,
                     *               "null_values": [],
                     *               "true_values": []
                     *             },
                     *             "description": "Texte. 0,0 % de valeurs nulles, 20 valeurs distinctes au profiling.",
                     *             "explanation": "Texte conservé. Espaces superflus retirés.",
                     *             "from_text": true,
                     *             "harmonize": {},
                     *             "included": true,
                     *             "inferred_type": "string",
                     *             "normalization": "collapse_whitespace",
                     *             "pii_level": null,
                     *             "pii_treatment": "none",
                     *             "pii_type": null,
                     *             "present_in_latest": true,
                     *             "rules": [
                     *               {
                     *                 "enabled": true,
                     *                 "explanation": "Clé primaire : les lignes sans valeur sont mises en quarantaine.",
                     *                 "kind": "not_null"
                     *               }
                     *             ],
                     *             "sentinels": [],
                     *             "source_column": "id_client",
                     *             "source_type": "VARCHAR",
                     *             "stats": {
                     *               "distinct_count": 20,
                     *               "invalid_count": 0,
                     *               "match_ratio": 1,
                     *               "null_count": 0,
                     *               "null_pct": 0,
                     *               "row_count": 20
                     *             },
                     *             "target_column": "id_client",
                     *             "target_type": "varchar"
                     *           },
                     *           {
                     *             "accepted_values": null,
                     *             "cast": {
                     *               "date_format": null,
                     *               "decimal_separator": null,
                     *               "false_values": [],
                     *               "leading_zeros": false,
                     *               "null_values": [],
                     *               "true_values": []
                     *             },
                     *             "description": "Texte. 0,0 % de valeurs nulles, 20 valeurs distinctes au profiling. Donnée personnelle : nom.",
                     *             "explanation": "Texte conservé. Espaces superflus retirés. Donnée personnelle (nom, confiance élevée) : en clair en Silver, pseudonymisée (HMAC-SHA256) dans serving et les exports.",
                     *             "from_text": true,
                     *             "harmonize": {},
                     *             "included": true,
                     *             "inferred_type": "string",
                     *             "normalization": "collapse_whitespace",
                     *             "pii_level": "high",
                     *             "pii_treatment": "hash",
                     *             "pii_type": "last_name",
                     *             "present_in_latest": true,
                     *             "rules": [],
                     *             "sentinels": [],
                     *             "source_column": "nom",
                     *             "source_type": "VARCHAR",
                     *             "stats": {
                     *               "distinct_count": 20,
                     *               "invalid_count": 0,
                     *               "match_ratio": 1,
                     *               "null_count": 0,
                     *               "null_pct": 0,
                     *               "row_count": 20
                     *             },
                     *             "target_column": "nom",
                     *             "target_type": "varchar"
                     *           }
                     *         ],
                     *         "created_at": "2026-11-16T16:16:33.989103Z",
                     *         "deduplication": {
                     *           "duplicate_rows": 0,
                     *           "enabled": true,
                     *           "explanation": "Déduplication exacte : aucun doublon au profiling, une seule occurrence conservée si des doublons apparaissent."
                     *         },
                     *         "id": "9a3c0298ed6544fa8360e82cd797f68c",
                     *         "model_name": "stg_clients",
                     *         "primary_key": {
                     *           "columns": [
                     *             "id_client"
                     *           ],
                     *           "conflicts": null,
                     *           "explanation": "Clé primaire retenue : id_client. Une ligne plus récente de même clé remplace l'ancienne. Si deux lignes d'un même lot ont la même clé : quand elles ne diffèrent que par des vides, la plus complète est gardée ; sinon toutes ses lignes vont en quarantaine.",
                     *           "quasi_unique": false,
                     *           "resolution": "quarantine"
                     *         },
                     *         "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *         "reviews": {},
                     *         "source_id": "99bed70ff45e4edb83b99ad4850cdbee",
                     *         "source_name": "clients",
                     *         "status": "applied",
                     *         "summary": "7 colonne(s) publiée(s) sur 7, 2 règle(s) de validité, 3 colonne(s) personnelle(s). Clé primaire retenue : id_client. Une ligne plus récente de même clé remplace l'ancienne. Si deux lignes d'un même lot ont la même clé : quand elles ne diffèrent que par des vides, la plus complète est gardée ; sinon toutes ses lignes vont en quarantaine.",
                     *         "updated_at": "2026-11-16T16:16:51.317756Z",
                     *         "version": 1,
                     *         "warnings": []
                     *       }
                     *     ]
                     */
                    "application/json": components["schemas"]["TransformationPlan"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    preview_source_sources__source_id__preview_get: {
        parameters: {
            query?: {
                limit?: number;
            };
            header?: never;
            path: {
                source_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "columns": [
                     *         "id_client",
                     *         "nom"
                     *       ],
                     *       "limit": 2,
                     *       "rows": [
                     *         {
                     *           "_batch_id": "0800c0771a27484f8138dda4e0e041f3",
                     *           "_ingested_at": "2026-11-16T17:17:35.069036+01:00",
                     *           "_row_hash": "a7ffac631f30c7b07070990bd3ab2dd2610861364842ab8fefafc521c225e613",
                     *           "_source_file": "clients.csv",
                     *           "date_inscription": "09/04/2022",
                     *           "email": "***",
                     *           "id_client": "CLI-0001",
                     *           "nom": "***",
                     *           "prénom": "***",
                     *           "segment": "particulier",
                     *           "ville": "Nantes"
                     *         },
                     *         {
                     *           "_batch_id": "0800c0771a27484f8138dda4e0e041f3",
                     *           "_ingested_at": "2026-11-16T17:17:35.069036+01:00",
                     *           "_row_hash": "cb9825b31beb8c8e49458226e5a361b717050d583225a2643add891bf05b497d",
                     *           "_source_file": "clients.csv",
                     *           "date_inscription": "22/04/2022",
                     *           "email": "***",
                     *           "id_client": "CLI-0002",
                     *           "nom": "***",
                     *           "prénom": "***",
                     *           "segment": "particulier",
                     *           "ville": "Lille"
                     *         }
                     *       ],
                     *       "source_id": "99bed70ff45e4edb83b99ad4850cdbee",
                     *       "total_rows": 21
                     *     }
                     */
                    "application/json": components["schemas"]["PreviewResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_profile_sources__source_id__profile_get: {
        parameters: {
            query?: {
                /** @description Defaults to the latest */
                version?: number | null;
            };
            header?: never;
            path: {
                source_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "candidate_keys": [
                     *         {
                     *           "columns": [
                     *             "id_client"
                     *           ],
                     *           "kind": "simple",
                     *           "uniqueness": 1
                     *         },
                     *         {
                     *           "columns": [
                     *             "nom"
                     *           ],
                     *           "kind": "simple",
                     *           "uniqueness": 1
                     *         }
                     *       ],
                     *       "column_count": 7,
                     *       "columns": [
                     *         {
                     *           "distinct_count": 21,
                     *           "inferred": {
                     *             "decimal_separator": null,
                     *             "format": null,
                     *             "from_text": true,
                     *             "inferred_type": "string",
                     *             "leading_zeros": false,
                     *             "match_ratio": 1,
                     *             "max_decimals": null,
                     *             "near_type": null,
                     *             "near_type_ratio": null,
                     *             "physical_type": "VARCHAR",
                     *             "sentinel_count": 0,
                     *             "sentinels": []
                     *           },
                     *           "is_constant": false,
                     *           "is_unique": true,
                     *           "max": null,
                     *           "max_length": 8,
                     *           "mean": null,
                     *           "min": null,
                     *           "min_length": 8,
                     *           "name": "id_client",
                     *           "null_count": 0,
                     *           "null_pct": 0,
                     *           "physical_type": "VARCHAR",
                     *           "pii": null,
                     *           "stddev": null,
                     *           "top_values": [
                     *             {
                     *               "count": 1,
                     *               "pct": 4.76,
                     *               "value": "CLI-0001"
                     *             },
                     *             {
                     *               "count": 1,
                     *               "pct": 4.76,
                     *               "value": "CLI-0002"
                     *             }
                     *           ],
                     *           "uniqueness": 1
                     *         },
                     *         {
                     *           "distinct_count": 21,
                     *           "inferred": {
                     *             "decimal_separator": null,
                     *             "format": null,
                     *             "from_text": true,
                     *             "inferred_type": "string",
                     *             "leading_zeros": false,
                     *             "match_ratio": 1,
                     *             "max_decimals": null,
                     *             "near_type": null,
                     *             "near_type_ratio": null,
                     *             "physical_type": "VARCHAR",
                     *             "sentinel_count": 0,
                     *             "sentinels": []
                     *           },
                     *           "is_constant": false,
                     *           "is_unique": true,
                     *           "max": null,
                     *           "max_length": 8,
                     *           "mean": null,
                     *           "min": null,
                     *           "min_length": 4,
                     *           "name": "nom",
                     *           "null_count": 0,
                     *           "null_pct": 0,
                     *           "physical_type": "VARCHAR",
                     *           "pii": {
                     *             "column": "nom",
                     *             "confidence": 0.85,
                     *             "level": "high",
                     *             "match_ratio": 1,
                     *             "method": "column name + value shape",
                     *             "name_hint": true,
                     *             "pii_type": "last_name"
                     *           },
                     *           "stddev": null,
                     *           "top_values": [
                     *             {
                     *               "count": 1,
                     *               "pct": 4.76,
                     *               "value": "André"
                     *             },
                     *             {
                     *               "count": 1,
                     *               "pct": 4.76,
                     *               "value": "Bernard"
                     *             }
                     *           ],
                     *           "uniqueness": 1
                     *         }
                     *       ],
                     *       "compositions": [],
                     *       "duplicates": {
                     *         "duplicate_groups": 0,
                     *         "duplicate_pct": 0,
                     *         "duplicate_rows": 0
                     *       },
                     *       "duration_ms": 508,
                     *       "entities": [],
                     *       "key_conflicts": [],
                     *       "pii": [
                     *         {
                     *           "column": "nom",
                     *           "confidence": 0.85,
                     *           "level": "high",
                     *           "match_ratio": 1,
                     *           "method": "column name + value shape",
                     *           "name_hint": true,
                     *           "pii_type": "last_name"
                     *         },
                     *         {
                     *           "column": "prénom",
                     *           "confidence": 0.95,
                     *           "level": "high",
                     *           "match_ratio": 1,
                     *           "method": "column name + value shape",
                     *           "name_hint": true,
                     *           "pii_type": "first_name"
                     *         }
                     *       ],
                     *       "profiled_at": "2026-11-16T16:17:35.988022Z",
                     *       "profiler_version": "2",
                     *       "quality": {
                     *         "components": [
                     *           {
                     *             "details": "mean null rate 0.0% over 7 column(s)",
                     *             "name": "completeness",
                     *             "points": 35,
                     *             "score": 1,
                     *             "weight": 35
                     *           },
                     *           {
                     *             "details": "0.0% exact duplicate rows",
                     *             "name": "uniqueness",
                     *             "points": 25,
                     *             "score": 1,
                     *             "weight": 25
                     *           }
                     *         ],
                     *         "formula": "score = 35 x completeness + 25 x uniqueness + 25 x validity + 15 x identifiability; completeness = 1 - mean null rate; uniqueness = 1 - duplicate row rate; validity = mean share of values matching each column's type; identifiability = 1 (simple key, or entity x period composite key such as id + year), 0.7 (other composite key), 0.5 (near-unique composite key) or 0 (none)",
                     *         "issues": [
                     *           "column 'nom' contains personal data (last_name, high confidence)",
                     *           "column 'prénom' contains personal data (first_name, high confidence)"
                     *         ],
                     *         "score": 100
                     *       },
                     *       "row_count": 21,
                     *       "sample_rows": null,
                     *       "sampled": false,
                     *       "source_id": "99bed70ff45e4edb83b99ad4850cdbee",
                     *       "source_name": "clients",
                     *       "variants": [],
                     *       "version": 2,
                     *       "version_id": "0800c0771a27484f8138dda4e0e041f3"
                     *     }
                     */
                    "application/json": components["schemas"]["ProfileReport"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_rejects_sources__source_id__rejects_get: {
        parameters: {
            query?: {
                limit?: number;
                /** @description Only the rows of this run */
                run_id?: string | null;
            };
            header?: never;
            path: {
                source_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "columns": [
                     *         "id_client",
                     *         "nom"
                     *       ],
                     *       "limit": 2,
                     *       "reasons": [],
                     *       "rows": [],
                     *       "runs": [],
                     *       "source_id": "99bed70ff45e4edb83b99ad4850cdbee",
                     *       "table": "stg_clients__rejects",
                     *       "total_rows": 0
                     *     }
                     */
                    "application/json": components["schemas"]["Quarantine"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_source_schedule_sources__source_id__schedule_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                source_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "created_at": "2026-11-16T16:18:09.813600Z",
                     *       "created_by": "7a1723dd00c74a45bfcd68c654300df5",
                     *       "description": "Toutes les heures",
                     *       "enabled": true,
                     *       "id": "2afc8932606e4867b65edb5549f27dc7",
                     *       "last_job_id": null,
                     *       "last_run_at": null,
                     *       "last_status": null,
                     *       "next_run_at": "2026-11-16T17:00:00Z",
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "spec": {
                     *         "cron": null,
                     *         "hour": 6,
                     *         "kind": "hourly",
                     *         "minute": 0,
                     *         "weekdays": [
                     *           0
                     *         ]
                     *       },
                     *       "target_id": "cf941a1c0c194712911cf904ba9a5864",
                     *       "target_type": "source",
                     *       "text": "toutes les heures",
                     *       "timezone": "Europe/Paris",
                     *       "updated_at": "2026-11-16T16:18:09.813600Z"
                     *     }
                     */
                    "application/json": components["schemas"]["Schedule"] | null;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    set_source_schedule_sources__source_id__schedule_put: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                source_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ScheduleUpdate"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "created_at": "2026-11-16T16:18:09.813600Z",
                     *       "created_by": "7a1723dd00c74a45bfcd68c654300df5",
                     *       "description": "Toutes les heures",
                     *       "enabled": true,
                     *       "id": "2afc8932606e4867b65edb5549f27dc7",
                     *       "last_job_id": null,
                     *       "last_run_at": null,
                     *       "last_status": null,
                     *       "next_run_at": "2026-11-16T17:00:00Z",
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "spec": {
                     *         "cron": null,
                     *         "hour": 6,
                     *         "kind": "hourly",
                     *         "minute": 0,
                     *         "weekdays": [
                     *           0
                     *         ]
                     *       },
                     *       "target_id": "cf941a1c0c194712911cf904ba9a5864",
                     *       "target_type": "source",
                     *       "text": "toutes les heures",
                     *       "timezone": "Europe/Paris",
                     *       "updated_at": "2026-11-16T16:18:09.813600Z"
                     *     }
                     */
                    "application/json": components["schemas"]["Schedule"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    delete_source_schedule_sources__source_id__schedule_delete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                source_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_versions_sources__source_id__versions_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                source_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example [
                     *       {
                     *         "bronze_path": "e14c1bf236b74a0fb46565e86398681d/bronze/clients/20261116T161633204448Z_v0001_clients.parquet",
                     *         "columns": [
                     *           {
                     *             "name": "id_client",
                     *             "technical": false,
                     *             "type": "VARCHAR"
                     *           },
                     *           {
                     *             "name": "nom",
                     *             "technical": false,
                     *             "type": "VARCHAR"
                     *           }
                     *         ],
                     *         "delimiter": ";",
                     *         "encoding": "cp1252",
                     *         "format": "csv",
                     *         "id": "6d59837378924430ac3ec912721194f1",
                     *         "ingested_at": "2026-11-16T16:16:33.204448Z",
                     *         "new_row_count": 20,
                     *         "original_filename": "clients.csv",
                     *         "row_count": 20,
                     *         "schema_drift": null,
                     *         "sheet_name": null,
                     *         "source_id": "99bed70ff45e4edb83b99ad4850cdbee",
                     *         "version": 1,
                     *         "warnings": []
                     *       },
                     *       {
                     *         "bronze_path": "e14c1bf236b74a0fb46565e86398681d/bronze/clients/20261116T161735069036Z_v0002_clients.parquet",
                     *         "columns": [
                     *           {
                     *             "name": "id_client",
                     *             "technical": false,
                     *             "type": "VARCHAR"
                     *           },
                     *           {
                     *             "name": "nom",
                     *             "technical": false,
                     *             "type": "VARCHAR"
                     *           }
                     *         ],
                     *         "delimiter": ";",
                     *         "encoding": "cp1252",
                     *         "format": "csv",
                     *         "id": "0800c0771a27484f8138dda4e0e041f3",
                     *         "ingested_at": "2026-11-16T16:17:35.069036Z",
                     *         "new_row_count": 2,
                     *         "original_filename": "clients.csv",
                     *         "row_count": 21,
                     *         "schema_drift": {
                     *           "added": [],
                     *           "has_drift": false,
                     *           "previous_version": 1,
                     *           "removed": [],
                     *           "type_changed": []
                     *         },
                     *         "sheet_name": null,
                     *         "source_id": "99bed70ff45e4edb83b99ad4850cdbee",
                     *         "version": 2,
                     *         "warnings": []
                     *       }
                     *     ]
                     */
                    "application/json": components["schemas"]["SourceVersion"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    upload_version_sources__source_id__versions_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                source_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "multipart/form-data": components["schemas"]["Body_upload_version_sources__source_id__versions_post"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "bronze_path": "e14c1bf236b74a0fb46565e86398681d/bronze/clients/20261116T161735069036Z_v0002_clients.parquet",
                     *       "column_count": 7,
                     *       "columns": [
                     *         {
                     *           "name": "id_client",
                     *           "technical": false,
                     *           "type": "VARCHAR"
                     *         },
                     *         {
                     *           "name": "nom",
                     *           "technical": false,
                     *           "type": "VARCHAR"
                     *         }
                     *       ],
                     *       "delimiter": ";",
                     *       "encoding": "cp1252",
                     *       "format": "csv",
                     *       "id": "99bed70ff45e4edb83b99ad4850cdbee",
                     *       "ingested_at": "2026-11-16T16:17:35.069036Z",
                     *       "latest_version_id": "0800c0771a27484f8138dda4e0e041f3",
                     *       "name": "clients",
                     *       "origin": null,
                     *       "original_filename": "clients.csv",
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "quality_score": 100,
                     *       "row_count": 21,
                     *       "schema_drift": {
                     *         "added": [],
                     *         "has_drift": false,
                     *         "previous_version": 1,
                     *         "removed": [],
                     *         "type_changed": []
                     *       },
                     *       "sheet_name": null,
                     *       "version": 2,
                     *       "warnings": []
                     *     }
                     */
                    "application/json": components["schemas"]["Source"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    accept_synonym_synonym_proposals__proposal_id__accept_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                proposal_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "created_at": "2026-11-16T16:17:47.729059Z",
                     *       "id": "8281e22423b5425f9e16de4668a730fa",
                     *       "mart_request_id": null,
                     *       "origin": "analyst",
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "proposed_by": "81b75f55a5eb48578949d60caacf078c",
                     *       "reviewed_at": "2026-11-16T16:17:47.787185Z",
                     *       "reviewed_by": "7a1723dd00c74a45bfcd68c654300df5",
                     *       "status": "accepted",
                     *       "synonym": "encaissements",
                     *       "target": "metric:montant"
                     *     }
                     */
                    "application/json": components["schemas"]["SynonymProposal"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    reject_synonym_synonym_proposals__proposal_id__reject_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                proposal_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "created_at": "2026-11-16T16:17:47.931100Z",
                     *       "id": "e9ce7d79bf9b401e830cf8e0fd24a619",
                     *       "mart_request_id": null,
                     *       "origin": "analyst",
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "proposed_by": "81b75f55a5eb48578949d60caacf078c",
                     *       "reviewed_at": "2026-11-16T16:17:47.993013Z",
                     *       "reviewed_by": "7a1723dd00c74a45bfcd68c654300df5",
                     *       "status": "rejected",
                     *       "synonym": "cité",
                     *       "target": "attribute:client.ville"
                     *     }
                     */
                    "application/json": components["schemas"]["SynonymProposal"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_table_tables__table_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                table_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "built_at": "2026-11-16T16:17:07.153054Z",
                     *       "columns": [
                     *         {
                     *           "name": "id_commande",
                     *           "technical": false,
                     *           "type": "VARCHAR"
                     *         },
                     *         {
                     *           "name": "num_ligne",
                     *           "technical": false,
                     *           "type": "BIGINT"
                     *         }
                     *       ],
                     *       "id": "ca2a9048f0704bc3bb560804e483eed2",
                     *       "last_run_id": "b9dbc7bad49742cf83d5cd9ecfe41c41",
                     *       "layer": "gold",
                     *       "name": "fct_ventes",
                     *       "owner_id": null,
                     *       "plan_version": 1,
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "publish": true,
                     *       "rejected_count": 0,
                     *       "row_count": 79,
                     *       "source_id": null
                     *     }
                     */
                    "application/json": components["schemas"]["WarehouseTable"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    update_table_tables__table_id__patch: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                table_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["TableUpdate"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "built_at": "2026-11-16T16:17:07.153054Z",
                     *       "columns": [
                     *         {
                     *           "name": "id_commande",
                     *           "technical": false,
                     *           "type": "VARCHAR"
                     *         },
                     *         {
                     *           "name": "num_ligne",
                     *           "technical": false,
                     *           "type": "BIGINT"
                     *         }
                     *       ],
                     *       "id": "ca2a9048f0704bc3bb560804e483eed2",
                     *       "last_run_id": "b9dbc7bad49742cf83d5cd9ecfe41c41",
                     *       "layer": "gold",
                     *       "name": "fct_ventes",
                     *       "owner_id": null,
                     *       "plan_version": 1,
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "publish": true,
                     *       "rejected_count": 0,
                     *       "row_count": 79,
                     *       "source_id": null
                     *     }
                     */
                    "application/json": components["schemas"]["WarehouseTable"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    export_table_tables__table_id__export_get: {
        parameters: {
            query?: {
                delimiter?: string | null;
                format?: components["schemas"]["ExportFormat"];
            };
            header?: never;
            path: {
                table_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    preview_table_tables__table_id__preview_get: {
        parameters: {
            query?: {
                limit?: number;
            };
            header?: never;
            path: {
                table_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "columns": [
                     *         "id_commande",
                     *         "num_ligne"
                     *       ],
                     *       "limit": 2,
                     *       "rows": [
                     *         {
                     *           "client_key": "e245de0c9eddf871349ff5f21d23b5c1",
                     *           "date_commande_key": 20240821,
                     *           "id_commande": "CMD-00005",
                     *           "montant": 25.5,
                     *           "nb_lignes": 1,
                     *           "num_ligne": 1,
                     *           "prix_unitaire": 8.5,
                     *           "produit_key": "63375b44e0078396c4ce9bfe23dbe36e",
                     *           "quantite": 3,
                     *           "statut": "livrée"
                     *         },
                     *         {
                     *           "client_key": "e3161539ef36a82e8a2c7d2252dd205e",
                     *           "date_commande_key": 20240708,
                     *           "id_commande": "CMD-00011",
                     *           "montant": 93.6,
                     *           "nb_lignes": 1,
                     *           "num_ligne": 1,
                     *           "prix_unitaire": 31.2,
                     *           "produit_key": "b41600f52c05f6bbacd0fe3fb78554bf",
                     *           "quantite": 3,
                     *           "statut": "livrée"
                     *         }
                     *       ],
                     *       "table_id": "ca2a9048f0704bc3bb560804e483eed2",
                     *       "total_rows": 79
                     *     }
                     */
                    "application/json": components["schemas"]["TablePreview"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_upload_uploads__upload_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                upload_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "chunk_size": 8388608,
                     *       "created_at": "2026-11-16T16:18:10.590994Z",
                     *       "created_by": "7a1723dd00c74a45bfcd68c654300df5",
                     *       "error": null,
                     *       "expires_at": "2026-11-18T16:18:10.590994Z",
                     *       "filename": "codes.csv",
                     *       "fingerprint": null,
                     *       "id": "d68d797a14b14b65b77c80fda2d6c913",
                     *       "job_id": null,
                     *       "mode": "auto",
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "received": 33,
                     *       "size": 33,
                     *       "source_id": null,
                     *       "status": "complete",
                     *       "updated_at": "2026-11-16T16:18:10.789017Z"
                     *     }
                     */
                    "application/json": components["schemas"]["UploadSession"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    cancel_upload_uploads__upload_id__delete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                upload_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "chunk_size": 8388608,
                     *       "created_at": "2026-11-16T16:18:11.463231Z",
                     *       "created_by": "7a1723dd00c74a45bfcd68c654300df5",
                     *       "error": null,
                     *       "expires_at": "2026-11-18T16:18:11.463231Z",
                     *       "filename": "gros.parquet",
                     *       "fingerprint": null,
                     *       "id": "ea1d1282f8e84a8aa73247a7ea690000",
                     *       "job_id": null,
                     *       "mode": "auto",
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "received": 0,
                     *       "size": 1000000000,
                     *       "source_id": null,
                     *       "status": "cancelled",
                     *       "updated_at": "2026-11-16T16:18:11.532483Z"
                     *     }
                     */
                    "application/json": components["schemas"]["UploadSession"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    put_chunk_uploads__upload_id__chunks_put: {
        parameters: {
            query: {
                offset: number;
            };
            header?: never;
            path: {
                upload_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/octet-stream": string;
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "chunk_size": 8388608,
                     *       "created_at": "2026-11-16T16:18:10.590994Z",
                     *       "created_by": "7a1723dd00c74a45bfcd68c654300df5",
                     *       "error": null,
                     *       "expires_at": "2026-11-18T16:18:10.590994Z",
                     *       "filename": "codes.csv",
                     *       "fingerprint": null,
                     *       "id": "d68d797a14b14b65b77c80fda2d6c913",
                     *       "job_id": null,
                     *       "mode": "auto",
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "received": 33,
                     *       "size": 33,
                     *       "source_id": null,
                     *       "status": "complete",
                     *       "updated_at": "2026-11-16T16:18:10.789017Z"
                     *     }
                     */
                    "application/json": components["schemas"]["UploadSession"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    complete_upload_uploads__upload_id__complete_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                upload_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "attempts": 1,
                     *       "cancel_requested": false,
                     *       "created_at": "2026-11-16T16:18:10.851959Z",
                     *       "created_by": "7a1723dd00c74a45bfcd68c654300df5",
                     *       "error": null,
                     *       "finished_at": "2026-11-16T16:18:11.369811Z",
                     *       "id": "e6b784b8997a45cbbd050f64c4c330ba",
                     *       "metrics": {
                     *         "dbt_tests": null,
                     *         "duplicates_removed": 0,
                     *         "duration_seconds": 0.488,
                     *         "exports": [],
                     *         "llm_calls": [],
                     *         "loads": [
                     *           {
                     *             "batches": 0,
                     *             "blocking_drift": false,
                     *             "cursor_value": null,
                     *             "duration_seconds": 0,
                     *             "mode": "full",
                     *             "object": "codes.csv",
                     *             "rows": 2,
                     *             "skipped": null,
                     *             "source_id": "2c41a90c0b044887aeb0e75ddfd8ef22",
                     *             "source_name": "codes",
                     *             "version": 1
                     *           }
                     *         ],
                     *         "models": [],
                     *         "profiled_sources": 1,
                     *         "relations_detected": 0,
                     *         "rows_loaded": 2,
                     *         "rows_read": 0,
                     *         "rows_rejected": 0,
                     *         "rows_valid": 0,
                     *         "serving_path": null,
                     *         "sources": [],
                     *         "unknown_member_rows": []
                     *       },
                     *       "params": {
                     *         "chain": false,
                     *         "connection_id": null,
                     *         "csv_delimiter": null,
                     *         "formats": [
                     *           "parquet",
                     *           "csv"
                     *         ],
                     *         "full_refresh": false,
                     *         "mart_request_id": null,
                     *         "schedule_id": null,
                     *         "source_ids": null,
                     *         "trigger": "manual",
                     *         "type": "ingest",
                     *         "upload_id": "d68d797a14b14b65b77c80fda2d6c913",
                     *         "use_llm": false
                     *       },
                     *       "progress": {
                     *         "done": [],
                     *         "failed": [],
                     *         "message": "lecture de codes.csv",
                     *         "percent": 100,
                     *         "running": [],
                     *         "step": "bronze",
                     *         "updated_at": "2026-11-16T16:18:11.356988Z"
                     *       },
                     *       "project_id": "e14c1bf236b74a0fb46565e86398681d",
                     *       "result": {
                     *         "sources": [
                     *           "2c41a90c0b044887aeb0e75ddfd8ef22"
                     *         ],
                     *         "upload_id": "d68d797a14b14b65b77c80fda2d6c913"
                     *       },
                     *       "started_at": "2026-11-16T16:18:10.869108Z",
                     *       "status": "succeeded",
                     *       "type": "ingest"
                     *     }
                     */
                    "application/json": components["schemas"]["Job"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
}

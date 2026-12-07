package org.jtools.__APP_ID__.api;

import java.util.Locale;
import java.util.Map;

import org.jtools.__APP_ID__.core.__APP_NAME__;
import org.jtools.framework.server.WebServer;
import org.jtools.framework.support.Catalogue;
import org.jtools.framework.support.Json;
import org.jtools.framework.support.Texts;

/**
 * __APP_NAME__'s HTTP API: each endpoint reads the request, asks {@link __APP_NAME__}, and turns its answer into JSON.
 * A translation and nothing more — a rule found here belongs in core. It translates into words too: core answers facts,
 * never sentences, and the texts the page shows, in each language, are this module's {@link #TEXTS} (sent to the page
 * by the framework's {@code GET /api/texts}). The page's TypeScript mirror of these endpoints is
 * frontend/src/app/api.service.ts. The program's name and version are the framework's {@code GET /api/about}.
 */
public final class __APP_NAME__Api {

    /** {@code GET}: {@code {"summary"}}. */
    public static final String STATUS = WebServer.API + "/status";
    private static final String J_SUMMARY = "summary";
    /** The program's texts, English first (the default) then French: texts.properties and texts_fr.properties beside this class. */
    public static final Catalogue TEXTS = Catalogue.load(__APP_NAME__Api.class, "org.jtools.__APP_ID__.api.texts", Locale.ENGLISH, Locale.FRENCH);

    private __APP_NAME__Api() {}

    /** Registers the endpoints on the server, answered by the application. */
    public static WebServer endpoints(WebServer server, __APP_NAME__ application) {
        return server.get(STATUS, ex -> status(application.status(), ex.texts()));
    }

    /** The status in the page's language. */
    static Map<String, Object> status(__APP_NAME__.Status status, Texts say) {
        Map<String, Object> out = Json.obj();
        out.put(J_SUMMARY, status.ready() ? say.t("status.ready", __APP_NAME__.NAME) : "");
        return out;
    }
}

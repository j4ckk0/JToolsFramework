package org.jtools.__APP_ID__.api;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.Map;

import org.jtools.__APP_ID__.core.__APP_NAME__;
import org.jtools.framework.server.WebServer;
import org.jtools.framework.support.Json;
import org.junit.jupiter.api.Test;

class __APP_NAME__ApiTest {

    @Test
    void answersTheBusinessStatusInThePagesLanguage() throws Exception {
        __APP_NAME__ application = new __APP_NAME__();
        try (WebServer server = __APP_NAME__Api.endpoints(new WebServer().catalogue(__APP_NAME__Api.TEXTS), application).start("127.0.0.1", 0)) {
            assertEquals(__APP_NAME__.NAME + " is ready.", summary(server, "en"));
            assertEquals(__APP_NAME__.NAME + " est prêt.", summary(server, "fr-FR,fr;q=0.9"));
        }
    }

    /** Every text in English has its French. */
    @Test
    void everyTextIsInBothLanguages() {
        assertEquals(__APP_NAME__Api.TEXTS.of(java.util.Locale.ENGLISH).all().keySet(),
                new java.util.TreeSet<>(frenchKeys()));
    }

    private static java.util.Set<String> frenchKeys() {
        java.util.Properties french = new java.util.Properties();
        try (var in = __APP_NAME__Api.class.getResourceAsStream("texts_fr.properties")) {
            french.load(new java.io.InputStreamReader(in, java.nio.charset.StandardCharsets.UTF_8));
        } catch (java.io.IOException e) {
            throw new java.io.UncheckedIOException(e);
        }
        return french.stringPropertyNames();
    }

    private static String summary(WebServer server, String acceptLanguage) throws Exception {
        HttpResponse<String> status = HttpClient.newHttpClient().send(
                HttpRequest.newBuilder(URI.create(server.url() + __APP_NAME__Api.STATUS.substring(1))).header("Accept-Language", acceptLanguage).build(),
                HttpResponse.BodyHandlers.ofString());
        assertEquals(200, status.statusCode());
        return (String) ((Map<?, ?>) Json.parse(status.body())).get("summary");
    }
}

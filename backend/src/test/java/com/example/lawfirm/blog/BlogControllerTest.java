package com.example.lawfirm.blog;

import org.junit.jupiter.api.Test;
import org.springframework.dao.DataAccessResourceFailureException;
import org.springframework.http.HttpStatus;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

class BlogControllerTest {

    private final BlogPostRepository repository = mock(BlogPostRepository.class);
    private final BlogController controller = new BlogController(new BlogService(repository), mock(TokenGuard.class));

    @Test
    void returnsPublishedArticle() {
        BlogPost post = new BlogPost();
        post.setSlug("fallo-consumo");
        when(repository.findBySlug(post.getSlug())).thenReturn(Optional.of(post));

        var response = controller.getBlogBySlug(post.getSlug());

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertSame(post, response.getBody());
    }

    @Test
    void returnsNotFoundWhenSlugDoesNotExist() {
        when(repository.findBySlug("ausente")).thenReturn(Optional.empty());

        assertEquals(HttpStatus.NOT_FOUND, controller.getBlogBySlug("ausente").getStatusCode());
    }

    @Test
    void propagatesAnUnavailableRepository() {
        var failure = new DataAccessResourceFailureException("Database unavailable");
        when(repository.findBySlug("fallo-consumo")).thenThrow(failure);

        assertSame(failure, assertThrows(DataAccessResourceFailureException.class,
                () -> controller.getBlogBySlug("fallo-consumo")));
    }
}

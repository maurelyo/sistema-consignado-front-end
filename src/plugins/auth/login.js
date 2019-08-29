import Cookies from 'vue-cookies';
import {resources} from '@/endpoints.env';

/**
 *
 * @returns {{logout: logout, cookieInfo: {}, token: *}}
 */
export default function userFactory() {
    // this.$cookies.set('LIENCE_AT', 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImp0aSI6IjM4ZjQzNjllYWFmZjc5NTdjZTE0Y2MzNTI1MTBkMzVhNTZmMzdlMWZkNmYxODdjOGIxZDQ2Zjk4MDNhMzgwYzE0NTEwMTBmY2I3ZGZjNWRmIn0.eyJhdWQiOiI0IiwianRpIjoiMzhmNDM2OWVhYWZmNzk1N2NlMTRjYzM1MjUxMGQzNWE1NmYzN2UxZmQ2ZjE4N2M4YjFkNDZmOTgwM2EzODBjMTQ1MTAxMGZjYjdkZmM1ZGYiLCJpYXQiOjE1NjcwMzg0MzMsIm5iZiI6MTU2NzAzODQzMywiZXhwIjoxNTk4NjYwODMzLCJzdWIiOiIyIiwic2NvcGVzIjpbXX0.uJYjWiUt6JORLETSi9iiYAWVugVw9R6SnPHvsJna4VaR35WUQuD1ja9JrXN2fMD-KEYHYcsYNsKtmQA3qgkC4q8TkPgPOiMnB7mnKSIy1m9gL79ji1Bc7LpFTWa5cPEcMl4Y9VQZrV7BXB7oGcGxvYBtzUB8ocLstrjczM5EFPjwUOLNyAhE0eXWjaL9IRi4iFqWTePOqUrS6GA0oMOepT6N0qsejHtcS7Anx-YDnKjdNjhduZo3lH7LNSOemUkKMiSMfBBcHi6ozP7hcU1Mx1-U2yS3UjwGzFEBYTjHL-zvL-f08aiJyj3zOGW9N5iC7IRZkI9fLLSHnZu8nAq3Yo25xx56qvZcSwh6t-GqWI1MtDwAJBRS6K9vgl6Xa8OIzI2QoGBOCRvHmQQrU3HfXSHI7JohtM0KUTQSweC2meq0xdQ1z-KDHGLjkSAs9kN0c6ZW2_6Nc4DOzUm9eohIeUTjb3nTZ1QiXLp3zfr1IECY6DNM1vqXmqD7FAxV0mA2RvJdBeuD8B_d1GV34eMqIpXSIbU0LYsenLohGQ81bdRFq0njD65ACksPqnvkht1g3ao4dBEK2YR7Dpu-IOMjx4QY3eW-VrzO_pF5h4KQA20xmInLX_lsZKRVdygtRPNjYg0QrQUMNwfzFy7sZOlXel_eYiX7_Yh6r6MGU9yON-I')

    // return {
    //     token: cookies.LIENCE_AT,
    //     cookieInfo: cookies.LIENCE_USER ? Cookies.getJSON('LIENCE_USER') : {},
    //     logout: function() {
    //         const endpoints = resources;
    //
    //         const cookieOptions = {
    //             domain: endpoints.dominioCliente,
    //             path: '/'
    //         };
    //
    //         Cookies.remove('LIENCE_AT', cookieOptions);
    //         Cookies.remove('LIENCE_USER', cookieOptions);
    //
    //         window.location.href = resources.dominioCliente + 'login';
    //     }
    // };
}

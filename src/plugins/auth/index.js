import axios from 'axios';
import {inject as injectAxios, requestInterceptor, responseErrorInterceptor} from "./interceptors"
import userFactory from './userFactory';
import PrivateRoute from './PrivateRoute'

export function inject(axios) {
    injectAxios(axios);
}
export { requestInterceptor, responseErrorInterceptor };
export { userFactory };
export { PrivateRoute };

injectAxios(axios);
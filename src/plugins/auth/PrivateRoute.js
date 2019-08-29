// // import React from 'react';
// // import {Route} from "react-router-dom";
// // import {withRouter} from 'react-router';
// import userFactory from './userFactory';
// import {resources} from '@/endpoints.env';
//
// export class PrivateRoute extends React.Component {
//     constructor(props) {
//         super(props);
//
//         this.willRender = true;
//     }
//
//     componentWillMount() {
//         const user = userFactory(),
//             isAuthenticated = Boolean(user.token);
//
//         if (!isAuthenticated) {
//             if (process.env.NODE_ENV !== 'production') {
//                 console.warn('Token inválido. Redirecionando para o Cordilheira');
//             }
//
//             redirectToCordilheira();
//
//             return this.willRender = false;
//         }
//     }
//
//     render() {
//         if (!this.willRender) {
//             return null;
//         }
//
//         const {component: Component, render, ...rest} = this.props;
//
//         return (
//             <Route {...rest} render={props => (
//                 Component ? (<Component {...props} />) : render(props)
//             )}/>
//         );
//     }
// }
//
// export function redirectToCordilheira() {
//     const cordilheira = resources.cordilheira;
//     window.location.href = cordilheira + 'autenticacao?redirectUrl=' + encodeURIComponent(window.location.href) ;
//     return false;
// }
//
// export default withRouter(PrivateRoute);

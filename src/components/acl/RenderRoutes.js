import React from 'react'
import PropTypes from 'prop-types';
import Switch from 'react-router/Switch'
import Route from 'react-router/Route'
import {PrivateRoute} from 'mre-authentication-react';
import AclRoute from './AclRoute';
import {connect} from "react-redux";
import {bindActionCreators} from "redux";
import * as aclActions from "../redux/actions";
import * as aclSelectors from "../redux/selectors";
import {withRouter} from "react-router";

export class RenderRoutes extends React.Component {
    componentDidMount() {
        this.props.aclActions.setRoutes(this.props.routes);
    }

    render() {
        if (!this.props.routes) {
            return null;
        }

        const extraProps = this.props.extraProps;

        return (
            <Switch>
                {
                    this.props.routes.map(function(route, i) {
                        let RouteComponent;
                        switch (route.type) {
                            default:
                            case 'route':
                                RouteComponent = Route;
                                break;

                            case 'private':
                                RouteComponent = PrivateRoute;
                                break;

                            case 'acl':
                                RouteComponent = AclRoute;
                                break;
                        }

                        const render = route.render ? route.render : function(props) {
                            return <route.component {...props} {...extraProps} route={route}/>
                        };

                        return <RouteComponent
                            key={route.key || i}
                            path={route.path}
                            exact={route.exact}
                            strict={route.strict}
                            location={route.location}
                            render={render}
                            acl={route.acl}
                        />
                    })
                }
            </Switch>
        )
    }
}

RenderRoutes.propTypes = {
    routes: PropTypes.arrayOf(PropTypes.shape({
        path: PropTypes.string.isRequired,
        exact: PropTypes.bool,
        strict: PropTypes.bool,
        location: PropTypes.object,
        component: PropTypes.oneOfType([PropTypes.element, PropTypes.func]),
        render: PropTypes.func
    }))
};

/**
 * Conecta o State do Redux nas Propriedades do Componente
 *
 * @param state State do Redux com os Reducers
 * @param ownProps
 * @return {{permissoes: *}} Objeto que será fundido às props do Componente
 */
function mapStateToProps(state, ownProps) {
    return {
        permissoes: aclSelectors.getPermissoes(state)
    };
}

/**
 * Mapeia as Actions do ACL nas Propriedades do Componente
 *
 * @return {{aclActions: {}}} Objeto que será fundido às props do Componente
 */
function mapDispatchToProps(dispatch) {
    return {
        aclActions: bindActionCreators(aclActions, dispatch),
    }
}

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(RenderRoutes));

import React from 'react';
import PropTypes from 'prop-types';
import { Link as ReactRouterLink } from 'react-router-dom';
import {connect} from "react-redux";
import * as aclSelectors from "../redux/selectors";

class Link extends React.Component {
    render () {
        const {hasAccess, ...props} = this.props;

        return (
            (hasAccess) ?
                <ReactRouterLink {...props} >
                    {this.props.children}
                </ReactRouterLink>
                : null
        );
    }
}

Link.propTypes = {
    to: PropTypes.string
};

/**
 * Conecta o State do Redux nas Propriedades do Componente
 *
 * @param state State do Redux com os Reducers
 * @param ownProps
 * @return {{permissoes: *}} Objeto que será fundido às props do Componente
 */
function mapStateToProps(state, ownProps) {
    const route = aclSelectors.findMatch(state, ownProps.to),
          acl = route ? route.acl : [];

    return {
        // matchedRoute: route,
        hasAccess: aclSelectors.checkAcl(state, acl)
    };
}

/**
 * Mapeia as Actions do ACL nas Propriedades do Componente
 *
 * @return {object} Objeto que será fundido às props do Componente
 */
function mapDispatchToProps() {
    return {}
}

export default connect(mapStateToProps, mapDispatchToProps)(Link);

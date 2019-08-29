import React from 'react';
import PropTypes from 'prop-types';
import {connect} from "react-redux";
import * as aclSelectors from "../redux/selectors";

class AclContainer extends React.Component {
    render() {
        return this.props.hasAccess ? this.props.children : null;
    }
}

AclContainer.propTypes = {
    acl: PropTypes.arrayOf(PropTypes.string),
    url: PropTypes.string
};

/**
 * Conecta o State do Redux nas Propriedades do Componente
 *
 * @param state State do Redux com os Reducers
 * @param ownProps
 * @return {{hasAccess: boolean}} Objeto que será fundido às props do Componente
 */
function mapStateToProps(state, ownProps) {
    const route = aclSelectors.findMatch(state, ownProps.url);
    let acl = [];

    // Pega as regras de ACL da rota, caso exista
    if (route && route.acl) {
        acl = acl.concat(route.acl);
    }

    // Faz o merge com as regras de ACL deste componente
    if (ownProps.acl && ownProps.acl.length) {
        ownProps.acl.forEach(function(rule) {
            if (acl.indexOf(rule) === -1) {
                acl.push(rule);
            }
        });
    }

    return {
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

export default connect(mapStateToProps, mapDispatchToProps)(AclContainer);

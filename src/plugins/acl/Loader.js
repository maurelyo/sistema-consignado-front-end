import React from 'react';
import PropTypes from 'prop-types';
import {CircularProgress} from 'react-md';
import {CSSTransition} from 'react-transition-group';
import {connect} from 'react-redux';
import {bindActionCreators} from 'redux';
import {userFactory} from 'mre-authentication-react';
import * as AclActions from '../redux/actions';
import * as aclSelectors from '../redux/selectors';

export class Loader extends React.Component {
    componentDidMount() {
        this.props.aclActions.loadPermissoes(this.props.sistema).then(() => {
            if (this.props.permissoes.length === 0) {
                userFactory().logout();
            }
        });
    }

    render() {
        return (
            <div>
                <CSSTransition
                    in={!this.props.permissoes}
                    className="acl-loader-wrapper layout-column layout-row layout-align-center-center"
                    classNames="fade"
                    timeout={500} // tempo que as classes irão fazer a transição (para animação)
                    unmountOnExit={true}
                >
                    <div>
                        <CircularProgress id="MreAclLoader" scale={3}/>
                    </div>
                </CSSTransition>
                {(this.props.permissoes && this.props.permissoes.length > 0) && this.props.children}
            </div>
        );
    }
}

Loader.propTypes = {
    sistema: PropTypes.string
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
        aclActions: bindActionCreators(AclActions, dispatch),
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(Loader);
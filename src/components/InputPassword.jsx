import React from "react";

export default class InputPassword extends React.Component {
    handlePasswordEdit = (e) => {
        this.props.onPasswordChange(e.target.value);
    };

    render() {
        const { value, error } = this.props;

        return <div className="field-group">
            <div className="label-row">
                <label htmlFor="password">Password</label>
                <span className="field-hint">8+ characters</span>
            </div>
            <input
                id="password"
                type="password"
                name="password"
                value={value}
                onChange={this.handlePasswordEdit}
                aria-invalid={Boolean(error)}
                aria-describedby="password-error"
                required
                minLength="8"
            />
            <p className="field-error" id="password-error">{error}</p>
        </div>;
    }
}

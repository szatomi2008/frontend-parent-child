import React from "react";

export default class InputEmail extends React.Component {
    handleEmailEdit = (e) => {
        this.props.onEmailChange(e.target.value);
    };

    render() {
        const { value, error } = this.props;

        return <div className="field-group">
            <label htmlFor="email">Email address</label>
            <input
                id="email"
                type="email"
                name="email"
                value={value}
                onChange={this.handleEmailEdit}
                aria-invalid={Boolean(error)}
                aria-describedby="email-error"
                required
            />
            <p className="field-error" id="email-error">{error}</p>
        </div>;
    }
}

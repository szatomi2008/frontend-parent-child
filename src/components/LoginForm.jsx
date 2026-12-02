import React from "react";
import InputEmail from "./InputEmail";
import InputPassword from "./InputPassword";

export default class LoginForm extends React.Component {
    state = {
        email: "",
        password: "",
        emailError: "",
        passwordError: "",
        successMessage: "",
    };

    handleEmailChange = (email) => {
        this.setState({ email, emailError: "", successMessage: "" });
    };

    handlePasswordChange = (password) => {
        this.setState({ password, passwordError: "", successMessage: "" });
    };

    validateEmail = (email) => {
        if (!email) {
            return "Email address is required.";
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return "Enter a valid email address.";
        }

        return "";
    };

    validatePassword = (password) => {
        if (!password) {
            return "Password is required.";
        }

        if (password.length < 8) {
            return "The password must be at least 8 characters.";
        }

        return "";
    };

    handleSubmit = (e) => {
        e.preventDefault();

        const emailError = this.validateEmail(this.state.email);
        const passwordError = this.validatePassword(this.state.password);
        const successMessage = emailError || passwordError ? "" : "Demo sign-in ready.";

        this.setState({ emailError, passwordError, successMessage });
    };

    render() {
        return <div className="form-area">
            <form onSubmit={this.handleSubmit} noValidate>
                <InputEmail
                    value={this.state.email}
                    error={this.state.emailError}
                    onEmailChange={this.handleEmailChange}
                />
                <InputPassword
                    value={this.state.password}
                    error={this.state.passwordError}
                    onPasswordChange={this.handlePasswordChange}
                />
                <button className="submit-button" type="submit">
                    Sign in
                </button>
            </form>

            {this.state.successMessage && (
                <p className="form-message success-message" role="status">
                    {this.state.successMessage}
                </p>
            )}
        </div>;
    }
}

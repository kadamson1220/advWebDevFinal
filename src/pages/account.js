export default function account(pageID) {
  const creating = pageID === "create";
  const form = creating
    ? `<form class="auth-form" id="signupForm">
        <label>First name<input name="firstName" type="text" autocomplete="given-name" required></label>
        <label>Last name<input name="lastName" type="text" autocomplete="family-name" required></label>
        <label>Email address<input name="email" type="email" autocomplete="email" required></label>
        <label>Password<input name="password" type="password" minlength="6" autocomplete="new-password" required></label>
        <button class="button button--auth" type="submit">CREATE ACCOUNT</button>
      </form>
      <p class="account-switch">Already have an account? <a href="#login">Sign In</a></p>`
    : `<form class="auth-form" id="loginForm">
        <label>Enter email address<input name="email" type="email" autocomplete="email" required></label>
        <label>Password<input name="password" type="password" autocomplete="current-password" required></label>
        <button class="button button--auth" type="submit">CONTINUE</button>
      </form>
      <p class="account-switch">Don't have an account? <a href="#create">Create an account</a></p>`;

  return `
    <section class="account-page" aria-label="Keurig account">
      <div class="account-logo">KEURIG<sup>®</sup></div>
      <div class="account-layout">
        <div class="account-panel">
          <h1>${creating ? "Create Account" : "Sign In"}</h1>
          ${form}
        </div>
        <aside class="account-ad">
          <h2>Prices Change.<br><span>Yours Won’t.</span></h2>
          <p>Lock in today's Auto-Delivery price through 2027.</p>
          <strong>No increases for over<br>a year — guaranteed</strong>
          <div class="ad-cup" aria-hidden="true">K</div>
        </aside>
      </div>
      <div class="account-footer">© 2026 Keurig Green Mountain, Inc. - All Rights Reserved　 Terms of Use　•　Privacy Policy　•　Modern Slavery Act</div>
    </section>`;
}

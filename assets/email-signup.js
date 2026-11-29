/* Monthly email signup.
 *
 * Markup (works with JavaScript off: the form posts straight to the list):
 *
 *   <section class="email-signup" aria-labelledby="es-title">
 *     <h2 id="es-title">Get one short email a month</h2>
 *     <p id="es-desc">What's new on the site, once a month. Unsubscribe any time.</p>
 *     <form action="LIST_FORM_URL" method="post" data-email-signup>
 *       <label for="es-email">Email address</label>
 *       <input id="es-email" name="email_address" type="email" autocomplete="email"
 *              required aria-describedby="es-desc es-status">
 *       <button type="submit">Sign up</button>
 *       <p id="es-status" class="es-status" role="status" aria-live="polite"></p>
 *     </form>
 *   </section>
 *
 * With JavaScript on, the form submits in place and says what happened in the
 * live region, so screen reader users hear the result without losing their place.
 */
(function () {
  var forms = document.querySelectorAll('form[data-email-signup]');
  Array.prototype.forEach.call(forms, function (form) {
    var status = form.querySelector('[role="status"]');
    var input = form.querySelector('input[type="email"]');
    var button = form.querySelector('button[type="submit"]');
    function say(msg, bad) {
      if (!status) return;
      status.textContent = msg;
      status.classList.toggle('es-error', !!bad);
    }
    form.addEventListener('submit', function (e) {
      if (!input.value || !input.checkValidity()) {
        e.preventDefault();
        say('Please enter a full email address, like name@example.com.', true);
        input.setAttribute('aria-invalid', 'true');
        input.focus();
        return;
      }
      if (!window.fetch || !window.FormData) return; // plain post
      e.preventDefault();
      input.removeAttribute('aria-invalid');
      button.disabled = true;
      say('Signing you up…');
      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      }).then(function (r) {
        if (!r.ok) throw new Error(r.status);
        form.reset();
        say('Check your inbox: we sent a link to confirm your signup.');
      }).catch(function () {
        say('That did not go through. Please try again in a minute.', true);
      }).then(function () {
        button.disabled = false;
      });
    });
  });
})();

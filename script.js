    const form = document.querySelector('#brew-form');
    const status = document.querySelector('#form-status');
    const password = document.querySelector('#password');
    const passwordToggle = document.querySelector('#toggle-password');
    const roast = document.querySelector('#roast');
    const roastValue = document.querySelector('#roast-value');
    const colorPicker = document.querySelector('#accent-color');
    const colorValue = document.querySelector('#color-value');
    const colorPreview = document.querySelector('#color-preview');
    const photoInput = document.querySelector('#photo');
    const fileHint = document.querySelector('#file-hint');

    passwordToggle.addEventListener('click', () => {
      const showing = password.type === 'password';
      password.type = showing ? 'text' : 'password';
      passwordToggle.textContent = showing ? 'Hide' : 'Show';
      passwordToggle.setAttribute('aria-pressed', String(showing));
    });

    roast.addEventListener('input', () => { roastValue.value = roast.value; });
    colorPicker.addEventListener('input', () => {
      colorValue.value = colorPicker.value;
      colorPreview.style.backgroundColor = colorPicker.value;
    });
    photoInput.addEventListener('change', () => {
      fileHint.textContent = photoInput.files.length ? `Selected: ${photoInput.files[0].name}` : 'type="file" · optional image, kept on this device';
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const guest = form.elements.fullName.value.trim();
      const drink = form.elements.drink.value;
      status.textContent = `Thanks, ${guest}! Your ${drink || 'coffee'} sample order is ready to preview. Nothing was sent.`;
      status.dataset.state = 'success';
    });
    form.addEventListener('reset', () => {
      window.setTimeout(() => {
        status.textContent = '';
        status.removeAttribute('data-state');
        password.type = 'password';
        passwordToggle.textContent = 'Show';
        passwordToggle.setAttribute('aria-pressed', 'false');
        roastValue.value = roast.value;
        colorValue.value = colorPicker.value;
        colorPreview.style.backgroundColor = colorPicker.value;
        fileHint.textContent = 'type="file" · optional image, kept on this device';
      }, 0);
    });

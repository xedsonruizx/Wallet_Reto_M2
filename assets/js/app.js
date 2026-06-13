/**
 * Aplicación principal — Lógica de flujo y control
 */

const AppManager = {

    init() {
        StorageManager.init();

        if (this.isOnAuthPage()) {
            this.initAuthPage();
        } else if (AuthManager.isAuthenticated()) {
            this.populateNavUser();
            this.initDashboardPage();
        } else {
            window.location.href = '../index.html';
        }
    },

    isOnAuthPage() {
        const path = window.location.pathname;
        return path.includes('index.html') || path.endsWith('/');
    },

    /** Inyecta avatar + nombre en el slot del navbar */
    populateNavUser() {
        const slot = document.getElementById('navUserSlot');
        if (!slot) return;
        const user = AuthManager.getCurrentUser();
        if (!user) return;
        const initial = user.name.charAt(0).toUpperCase();
        const firstName = user.name.split(' ')[0];
        slot.innerHTML = `
            <div class="d-flex align-items-center gap-2">
                <div class="nav-avatar">${initial}</div>
                <span class="d-none d-md-inline text-white fw-semibold" style="font-size:.85rem;">${firstName}</span>
            </div>`;
    },

    // ── Auth ────────────────────────────────────────────────────────

    initAuthPage() {
        const container = document.getElementById('app-container');
        if (!container) return;

        container.innerHTML = `
            <div class="min-vh-100 d-flex align-items-center justify-content-center p-3">
                <div class="card border-0 shadow-lg rounded-4 overflow-hidden fade-in" style="max-width:420px;width:100%;">

                    <!-- Cabecera con gradiente -->
                    <div class="login-header-grad">
                        <div class="login-logo-box">
                            <i class="fas fa-wallet text-white"></i>
                        </div>
                        <h1 class="h3 fw-bold mb-1" style="letter-spacing:-.3px;">Alke Wallet</h1>
                        <p class="mb-0 small" style="opacity:.75;">Tu billetera digital segura</p>
                    </div>

                    <!-- Cuerpo -->
                    <div class="card-body p-4">

                        <!-- Tabs de autenticación -->
                        <ul class="nav auth-tabs mb-4" id="authTabs" role="tablist">
                            <li class="nav-item" role="presentation">
                                <button class="nav-link active" id="tab-login"
                                    data-bs-toggle="tab" data-bs-target="#tabLogin" type="button" role="tab">
                                    <i class="fas fa-sign-in-alt me-1"></i>Iniciar sesión
                                </button>
                            </li>
                            <li class="nav-item" role="presentation">
                                <button class="nav-link" id="tab-register"
                                    data-bs-toggle="tab" data-bs-target="#tabRegister" type="button" role="tab">
                                    <i class="fas fa-user-plus me-1"></i>Registrarse
                                </button>
                            </li>
                        </ul>

                        <div class="tab-content">

                            <!-- LOGIN -->
                            <div class="tab-pane fade show active" id="tabLogin" role="tabpanel">
                                <form id="loginForm">
                                    <div class="mb-3">
                                        <label for="loginEmail" class="form-label fw-semibold text-uppercase text-secondary" style="font-size:.72rem;letter-spacing:.5px;">Correo electrónico</label>
                                        <input type="email" class="form-control rounded-3" id="loginEmail" placeholder="tu@correo.com" required>
                                    </div>
                                    <div class="mb-3">
                                        <label for="loginPassword" class="form-label fw-semibold text-uppercase text-secondary" style="font-size:.72rem;letter-spacing:.5px;">Contraseña</label>
                                        <input type="password" class="form-control rounded-3" id="loginPassword" placeholder="••••••••" required>
                                    </div>
                                    <div class="alert alert-info py-2 px-3 d-flex align-items-center gap-2 mb-4" style="font-size:.8rem;border-radius:10px;">
                                        <i class="fas fa-info-circle"></i>
                                        Demo: <strong>juan@example.com</strong> / <strong>123456</strong>
                                    </div>
                                    <button type="submit" class="btn btn-primary w-100 fw-bold rounded-3 py-2">
                                        <i class="fas fa-lock-open me-2"></i>Iniciar sesión
                                    </button>
                                </form>
                            </div>

                            <!-- REGISTRO -->
                            <div class="tab-pane fade" id="tabRegister" role="tabpanel">
                                <form id="registerForm">
                                    <div class="mb-3">
                                        <label for="registerName" class="form-label fw-semibold text-uppercase text-secondary" style="font-size:.72rem;letter-spacing:.5px;">Nombre completo</label>
                                        <input type="text" class="form-control rounded-3" id="registerName" placeholder="Tu nombre" required>
                                    </div>
                                    <div class="mb-3">
                                        <label for="registerEmail" class="form-label fw-semibold text-uppercase text-secondary" style="font-size:.72rem;letter-spacing:.5px;">Correo electrónico</label>
                                        <input type="email" class="form-control rounded-3" id="registerEmail" placeholder="tu@correo.com" required>
                                    </div>
                                    <div class="mb-3">
                                        <label for="registerPassword" class="form-label fw-semibold text-uppercase text-secondary" style="font-size:.72rem;letter-spacing:.5px;">Contraseña</label>
                                        <input type="password" class="form-control rounded-3" id="registerPassword" placeholder="Mínimo 6 caracteres" required>
                                    </div>
                                    <div class="mb-4">
                                        <label for="registerConfirmPassword" class="form-label fw-semibold text-uppercase text-secondary" style="font-size:.72rem;letter-spacing:.5px;">Confirmar contraseña</label>
                                        <input type="password" class="form-control rounded-3" id="registerConfirmPassword" placeholder="Repite tu contraseña" required>
                                    </div>
                                    <button type="submit" class="btn btn-primary w-100 fw-bold rounded-3 py-2">
                                        <i class="fas fa-user-check me-2"></i>Crear cuenta
                                    </button>
                                </form>
                            </div>

                        </div>
                    </div>
                </div>
            </div>`;

        document.getElementById('loginForm').addEventListener('submit', e => this.handleLogin(e));
        document.getElementById('registerForm').addEventListener('submit', e => this.handleRegister(e));

        // jQuery: auto-foco en email al cargar, y toggle mostrar/ocultar contraseña
        $('#loginEmail').focus();
        $('input[type="password"]').each(function() {
            const $input = $(this);
            const $toggle = $('<span>', {
                html: '<i class="fas fa-eye"></i>',
                css: { position:'absolute', right:'12px', top:'50%', transform:'translateY(-50%)',
                       cursor:'pointer', color:'#94a3b8', fontSize:'.85rem' }
            }).on('click', function() {
                const isPass = $input.attr('type') === 'password';
                $input.attr('type', isPass ? 'text' : 'password');
                $(this).find('i').toggleClass('fa-eye fa-eye-slash');
            });
            $input.parent().css('position', 'relative').append($toggle);
        });
    },

    handleLogin(event) {
        event.preventDefault();
        const email    = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        const result   = AuthManager.login(email, password);
        if (result.success) {
            UIHelpers.showAlert('¡Bienvenido, ' + result.user.name + '!', 'success');
            setTimeout(() => { window.location.href = 'pages/menu.html'; }, 1200);
        } else {
            UIHelpers.showAlert(result.message, 'danger');
        }
    },

    handleRegister(event) {
        event.preventDefault();
        const name            = document.getElementById('registerName').value;
        const email           = document.getElementById('registerEmail').value;
        const password        = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('registerConfirmPassword').value;
        const result          = AuthManager.register(email, password, name, confirmPassword);
        if (result.success) {
            UIHelpers.showAlert('¡Cuenta creada exitosamente!', 'success');
            setTimeout(() => { window.location.href = 'pages/menu.html'; }, 1200);
        } else {
            UIHelpers.showAlert(result.message, 'danger');
        }
    },

    // ── Routing ─────────────────────────────────────────────────────

    initDashboardPage() {
        const path = window.location.pathname;
        if      (path.includes('menu.html'))         this.initMenuPage();
        else if (path.includes('deposit.html'))      this.initDepositPage();
        else if (path.includes('sendmoney.html'))    this.initSendMoneyPage();
        else if (path.includes('transactions.html')) this.initTransactionsPage();
        else if (path.includes('accounts.html'))     this.initAccountsPage();
    },

    // ── Menú / Dashboard ────────────────────────────────────────────

    initMenuPage() {
        const user      = AuthManager.getCurrentUser();
        const container = document.getElementById('app-container');
        if (!container) return;

        container.innerHTML = `
            <div class="container py-4">

                <!-- Saludo -->
                <div class="d-flex align-items-center gap-3 mb-4 fade-in">
                    <div class="nav-avatar" style="width:50px;height:50px;border-radius:14px;font-size:1.1rem;">
                        ${user.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <p class="mb-0 text-white-50 fw-semibold" style="font-size:.75rem;letter-spacing:.4px;text-transform:uppercase;">Bienvenido</p>
                        <h2 class="mb-0 text-white fw-bold" style="font-size:1.2rem;letter-spacing:-.2px;">${user.name}</h2>
                    </div>
                </div>

                <!-- Balance Hero -->
                <div class="balance-hero mb-4 fade-in d1">
                    <p class="balance-label">Saldo disponible</p>
                    <div class="balance-amount">${UIHelpers.formatMoney(user.balance)}</div>
                    <div class="balance-actions">
                        <button class="btn-glass" onclick="AppManager.navigateToPage('deposit.html')">
                            <i class="fas fa-plus-circle"></i> Depositar
                        </button>
                        <button class="btn-glass" onclick="AppManager.navigateToPage('sendmoney.html')">
                            <i class="fas fa-paper-plane"></i> Enviar
                        </button>
                        <button class="btn-glass" onclick="AppManager.navigateToPage('transactions.html')">
                            <i class="fas fa-list-ul"></i> Historial
                        </button>
                    </div>
                </div>

                <!-- Transacciones recientes -->
                <div class="card border-0 shadow-sm rounded-4 fade-in d2">
                    <div class="card-header bg-white border-0 py-3 px-4 d-flex justify-content-between align-items-center rounded-top-4">
                        <h6 class="mb-0 fw-bold">Últimas transacciones</h6>
                        <a href="transactions.html" class="btn btn-sm btn-outline-primary rounded-pill px-3" style="font-size:.78rem;font-weight:700;">Ver todas</a>
                    </div>
                    <div class="card-body p-0 pb-2">
                        ${this.getRecentTransactionsHTML(user.id)}
                    </div>
                </div>

            </div>`;

        // ── Efectos jQuery ──
        // Counter del saldo
        const $bal = $('.balance-amount');
        const target = user.balance;
        $bal.text('$0');
        $({ n: 0 }).animate({ n: target }, {
            duration: 950,
            easing: 'swing',
            step(now) { $bal.text(UIHelpers.formatMoney(now)); },
            complete() { $bal.text(UIHelpers.formatMoney(target)); }
        });

        // Filas de transacciones en cascada
        $('.tx-row').each(function(i) {
            $(this).delay(i * 100).fadeIn(320);
        });
    },

    getRecentTransactionsHTML(userId) {
        const txs = StorageManager.getUserTransactions(userId).slice(0, 5);

        if (txs.length === 0) {
            return `
                <div class="text-center py-5 text-muted">
                    <i class="fas fa-receipt fs-1 d-block mb-3 text-secondary opacity-50"></i>
                    <h6 class="fw-bold text-secondary">Sin transacciones aún</h6>
                    <p class="small mb-3">Realiza tu primer depósito para empezar</p>
                    <button class="btn btn-primary btn-sm rounded-pill px-4 fw-bold"
                        onclick="AppManager.navigateToPage('deposit.html')">
                        <i class="fas fa-plus me-1"></i>Depositar
                    </button>
                </div>`;
        }

        return txs.map(tx => `
            <div class="tx-row d-flex align-items-center gap-3 px-4 py-3 border-bottom" style="display:none!important;">
                <div class="grad-icon ${tx.type}">
                    <i class="${UIHelpers.getTransactionIcon(tx.type)}"></i>
                </div>
                <div class="flex-grow-1 overflow-hidden">
                    <div class="fw-semibold text-truncate" style="font-size:.875rem;">
                        ${tx.recipientName || tx.description || UIHelpers.getTransactionDescription(tx.type)}
                    </div>
                    <div class="text-muted" style="font-size:.72rem;">${UIHelpers.formatDate(tx.date)}</div>
                </div>
                <div class="fw-bold ${tx.type === 'deposit' ? 'text-success' : 'text-danger'}" style="font-size:.9rem;white-space:nowrap;">
                    ${tx.type === 'deposit' ? '+' : '−'}${UIHelpers.formatMoney(tx.amount)}
                </div>
            </div>`).join('');
    },

    // ── Depósito ─────────────────────────────────────────────────────

    initDepositPage() {
        const user      = AuthManager.getCurrentUser();
        const container = document.getElementById('app-container');
        if (!container) return;

        container.innerHTML = `
            <div class="container py-4">
                <div class="row justify-content-center">
                    <div class="col-lg-5 col-md-7">

                        <!-- Balance mini -->
                        <div class="balance-hero mb-4 fade-in" style="padding:1.25rem 1.6rem;">
                            <p class="balance-label">Tu saldo disponible</p>
                            <div class="balance-amount" style="font-size:1.9rem;margin-bottom:0;">${UIHelpers.formatMoney(user.balance)}</div>
                        </div>

                        <!-- Formulario -->
                        <div class="card border-0 shadow-sm rounded-4 fade-in d1">
                            <div class="card-header bg-white border-0 py-3 px-4 rounded-top-4">
                                <h6 class="mb-0 fw-bold">
                                    <i class="fas fa-arrow-down text-success me-2"></i>Realizar depósito
                                </h6>
                            </div>
                            <div class="card-body p-4">

                                ${StorageManager.getUserAccounts(user.id).length > 0 ? `
                                <div class="mb-4">
                                    <label class="form-label fw-semibold text-uppercase text-secondary" style="font-size:.72rem;letter-spacing:.5px;">Cuenta origen</label>
                                    <select class="form-select rounded-3" id="depositAccount">
                                        <option value="">— Sin especificar —</option>
                                        ${StorageManager.getUserAccounts(user.id).map(a => `
                                            <option value="${a.id}">${a.bankName} · ${a.accountType} · ****${a.accountNumber.slice(-4)}</option>
                                        `).join('')}
                                    </select>
                                    <div class="mt-1">
                                        <a href="accounts.html" class="small text-primary fw-semibold">
                                            <i class="fas fa-cog me-1"></i>Gestionar cuentas
                                        </a>
                                    </div>
                                </div>` : `
                                <div class="alert alert-warning d-flex align-items-center gap-2 rounded-3 py-2 mb-4" style="font-size:.82rem;">
                                    <i class="fas fa-university"></i>
                                    <span>No tienes cuentas bancarias. <a href="accounts.html" class="fw-bold alert-link">Agrega una</a>.</span>
                                </div>`}

                            <div class="mb-3">
                                    <label for="depositAmount" class="form-label fw-semibold text-uppercase text-secondary" style="font-size:.72rem;letter-spacing:.5px;">Monto</label>
                                    <div class="input-group">
                                        <span class="input-group-text fw-bold text-secondary">$</span>
                                        <input type="number" class="form-control rounded-end-3" id="depositAmount" placeholder="0.00" step="0.01" min="1">
                                    </div>
                                    <div class="d-flex gap-2 flex-wrap mt-2">
                                        <button class="btn-quick" type="button" onclick="AppManager.setAmount('depositAmount', 50000)">$50k</button>
                                        <button class="btn-quick" type="button" onclick="AppManager.setAmount('depositAmount', 100000)">$100k</button>
                                        <button class="btn-quick" type="button" onclick="AppManager.setAmount('depositAmount', 250000)">$250k</button>
                                        <button class="btn-quick" type="button" onclick="AppManager.setAmount('depositAmount', 500000)">$500k</button>
                                    </div>
                                </div>

                                <div class="mb-4">
                                    <label for="depositDescription" class="form-label fw-semibold text-uppercase text-secondary" style="font-size:.72rem;letter-spacing:.5px;">
                                        Descripción <span class="text-lowercase fw-normal">(opcional)</span>
                                    </label>
                                    <input type="text" class="form-control rounded-3" id="depositDescription" placeholder="Ej: Depósito de nómina">
                                </div>

                                <!-- Resumen -->
                                <div class="bg-body-secondary rounded-3 p-3 mb-4">
                                    <div class="d-flex justify-content-between small mb-2">
                                        <span class="text-muted fw-medium">Saldo actual</span>
                                        <span class="fw-bold">${UIHelpers.formatMoney(user.balance)}</span>
                                    </div>
                                    <div class="d-flex justify-content-between small border-top pt-2">
                                        <span class="text-muted fw-medium">Nuevo saldo</span>
                                        <span class="fw-bold text-primary" id="newBalance">${UIHelpers.formatMoney(user.balance)}</span>
                                    </div>
                                </div>

                                <button class="btn btn-primary w-100 fw-bold rounded-3 py-2 mb-2" id="submitDeposit">
                                    <i class="fas fa-check-circle me-2"></i>Confirmar depósito
                                </button>
                                <a href="menu.html" class="btn btn-outline-secondary w-100 fw-bold rounded-3 py-2">
                                    <i class="fas fa-arrow-left me-2"></i>Volver
                                </a>
                            </div>
                        </div>

                    </div>
                </div>
            </div>`;

        document.getElementById('depositAmount').addEventListener('input', e => {
            const amount = parseFloat(e.target.value) || 0;
            document.getElementById('newBalance').textContent = UIHelpers.formatMoney(user.balance + amount);
        });

        document.getElementById('submitDeposit').addEventListener('click', () => this.handleDeposit(user.id));

        // jQuery: counter del saldo
        const $bal = $('.balance-amount');
        const target = user.balance;
        $bal.text('$0');
        $({ n: 0 }).animate({ n: target }, {
            duration: 800,
            easing: 'swing',
            step(now) { $bal.text(UIHelpers.formatMoney(now)); },
            complete() { $bal.text(UIHelpers.formatMoney(target)); }
        });

        // jQuery: feedback visual en campo de monto
        $('#depositAmount').on('input blur', function() {
            const val = parseFloat($(this).val());
            if (!$(this).val()) {
                $(this).removeClass('is-valid is-invalid');
            } else if (!val || val <= 0) {
                $(this).removeClass('is-valid').addClass('is-invalid');
            } else {
                $(this).removeClass('is-invalid').addClass('is-valid');
            }
        }).on('focus', function() {
            $(this).removeClass('is-valid is-invalid');
        });

        // jQuery: pulse en botones rápidos
        $(document).on('click', '.btn-quick', function() {
            $(this).addClass('tapped');
            setTimeout(() => $(this).removeClass('tapped'), 180);
        });
    },

    setAmount(fieldId, amount) {
        const field = document.getElementById(fieldId);
        if (field) { field.value = amount; field.dispatchEvent(new Event('input')); }
    },

    handleDeposit(userId) {
        const amount      = parseFloat(document.getElementById('depositAmount').value);
        const description = document.getElementById('depositDescription').value || 'Depósito';
        if (!amount || amount <= 0) { UIHelpers.showAlert('Ingresa un monto válido', 'danger'); return; }

        const user = AuthManager.getCurrentUser();
        StorageManager.updateUserBalance(userId, user.balance + amount);
        StorageManager.addTransaction({ userId, type: 'deposit', amount, description });

        UIHelpers.showAlert('¡Depósito realizado exitosamente!', 'success');
        setTimeout(() => { window.location.href = 'menu.html'; }, 1200);
    },

    // ── Enviar dinero ────────────────────────────────────────────────

    initSendMoneyPage() {
        const user      = AuthManager.getCurrentUser();
        const container = document.getElementById('app-container');
        if (!container) return;

        container.innerHTML = `
            <div class="container py-4">
                <div class="row justify-content-center">
                    <div class="col-lg-6 col-md-8">

                        <div class="card border-0 shadow-sm rounded-4 fade-in">
                            <div class="card-header bg-white border-0 py-3 px-4 d-flex justify-content-between align-items-center rounded-top-4">
                                <h6 class="mb-0 fw-bold">
                                    <i class="fas fa-paper-plane text-primary me-2"></i>Enviar dinero
                                </h6>
                            </div>
                            <div class="card-body p-4">
                                <form id="sendMoneyForm">

                                    <!-- Contacto -->
                                    <div class="mb-4">
                                        <div class="d-flex justify-content-between align-items-center mb-2">
                                            <label class="form-label fw-semibold text-uppercase text-secondary mb-0"
                                                style="font-size:.72rem;letter-spacing:.5px;">Destinatario</label>
                                            <button type="button" class="btn btn-sm btn-outline-primary rounded-3 fw-semibold"
                                                onclick="AppManager.openContactModal()">
                                                <i class="fas fa-user-plus me-1"></i>Nuevo contacto
                                            </button>
                                        </div>
                                        <div class="input-group mb-2">
                                            <span class="input-group-text text-secondary">
                                                <i class="fas fa-search" style="font-size:.8rem;"></i>
                                            </span>
                                            <input type="text" id="contactSearch"
                                                class="form-control rounded-end-3"
                                                placeholder="Buscar por nombre, correo o banco…"
                                                style="font-size:.875rem;">
                                        </div>
                                        <div id="contactGrid">
                                            ${this.renderContactGrid(StorageManager.getUserContacts(user.id), user.id)}
                                        </div>
                                        <input type="hidden" id="selectedContactEmail">
                                        <input type="hidden" id="selectedContactName">
                                        <input type="hidden" id="selectedContactBank">
                                    </div>

                                    <!-- Monto -->
                                    <div class="mb-3">
                                        <label for="transferAmount" class="form-label fw-semibold text-uppercase text-secondary"
                                            style="font-size:.72rem;letter-spacing:.5px;">Monto</label>
                                        <div class="input-group">
                                            <span class="input-group-text fw-bold text-secondary">$</span>
                                            <input type="number" class="form-control rounded-end-3" id="transferAmount"
                                                placeholder="0.00" step="0.01" min="1" required>
                                        </div>
                                        <div class="d-flex gap-2 flex-wrap mt-2">
                                            <button class="btn-quick" type="button" onclick="AppManager.setAmount('transferAmount', 50000)">$50k</button>
                                            <button class="btn-quick" type="button" onclick="AppManager.setAmount('transferAmount', 100000)">$100k</button>
                                            <button class="btn-quick" type="button" onclick="AppManager.setAmount('transferAmount', 200000)">$200k</button>
                                        </div>
                                    </div>

                                    <!-- Descripción -->
                                    <div class="mb-4">
                                        <label for="transferDescription" class="form-label fw-semibold text-uppercase text-secondary"
                                            style="font-size:.72rem;letter-spacing:.5px;">
                                            Descripción <span class="text-lowercase fw-normal">(opcional)</span>
                                        </label>
                                        <input type="text" class="form-control rounded-3" id="transferDescription"
                                            placeholder="Ej: Pago de deuda">
                                    </div>

                                    <!-- Resumen -->
                                    <div class="bg-body-secondary rounded-3 p-3 mb-4">
                                        <div class="d-flex justify-content-between small mb-2">
                                            <span class="text-muted fw-medium">Saldo actual</span>
                                            <span class="fw-bold">${UIHelpers.formatMoney(user.balance)}</span>
                                        </div>
                                        <div class="d-flex justify-content-between small border-top pt-2">
                                            <span class="text-muted fw-medium">Saldo restante</span>
                                            <span class="fw-bold text-primary" id="remainingBalance">${UIHelpers.formatMoney(user.balance)}</span>
                                        </div>
                                    </div>

                                    <button type="submit" class="btn btn-primary w-100 fw-bold rounded-3 py-2 mb-2">
                                        <i class="fas fa-paper-plane me-2"></i>Enviar dinero
                                    </button>
                                    <a href="menu.html" class="btn btn-outline-secondary w-100 fw-bold rounded-3 py-2">
                                        <i class="fas fa-arrow-left me-2"></i>Volver
                                    </a>
                                </form>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            <!-- Modal: Contacto (crear / editar) -->
            <div class="modal fade" id="contactModal" tabindex="-1" aria-labelledby="contactModalLabel" aria-hidden="true">
                <div class="modal-dialog modal-dialog-centered">
                    <div class="modal-content border-0 rounded-4 shadow-lg">
                        <div class="modal-header border-0 px-4 pt-4 pb-0">
                            <h5 class="modal-title fw-bold" id="contactModalLabel">
                                <i class="fas fa-user-plus text-primary me-2" id="contactModalIcon"></i>
                                <span id="contactModalTitle">Nuevo contacto</span>
                            </h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button>
                        </div>
                        <div class="modal-body px-4 pt-3">
                            <input type="hidden" id="contactEditId">
                            <div class="mb-3">
                                <label for="newContactName" class="form-label fw-semibold text-uppercase text-secondary"
                                    style="font-size:.72rem;letter-spacing:.5px;">Nombre</label>
                                <input type="text" class="form-control rounded-3" id="newContactName"
                                    placeholder="Nombre completo">
                            </div>
                            <div class="mb-3">
                                <label for="newContactEmail" class="form-label fw-semibold text-uppercase text-secondary"
                                    style="font-size:.72rem;letter-spacing:.5px;">Correo electrónico</label>
                                <input type="email" class="form-control rounded-3" id="newContactEmail"
                                    placeholder="correo@ejemplo.com">
                            </div>
                            <div class="mb-1">
                                <label for="newContactBank" class="form-label fw-semibold text-uppercase text-secondary"
                                    style="font-size:.72rem;letter-spacing:.5px;">Banco <span class="text-lowercase fw-normal">(opcional)</span></label>
                                <input type="text" class="form-control rounded-3" id="newContactBank"
                                    placeholder="Ej: Bancolombia, Nequi…">
                            </div>
                        </div>
                        <div class="modal-footer border-0 px-4 pb-4">
                            <button type="button" class="btn btn-outline-secondary rounded-3 fw-semibold"
                                data-bs-dismiss="modal">Cancelar</button>
                            <button type="button" class="btn btn-primary rounded-3 fw-bold px-4"
                                onclick="AppManager.saveContact(${user.id})">
                                <i class="fas fa-save me-2"></i>Guardar
                            </button>
                        </div>
                    </div>
                </div>
            </div>`;

        document.getElementById('transferAmount').addEventListener('input', e => {
            const remaining = user.balance - (parseFloat(e.target.value) || 0);
            const el = document.getElementById('remainingBalance');
            el.textContent = UIHelpers.formatMoney(remaining);
            el.className   = 'fw-bold ' + (remaining < 0 ? 'text-danger' : 'text-primary');
        });

        document.getElementById('sendMoneyForm').addEventListener('submit', e => this.handleSendMoney(e, user.id));

        // ── Efectos jQuery ──
        // Buscador de contactos en tiempo real
        $('#contactSearch').on('input', function() {
            const term = $(this).val().toLowerCase().trim();
            $('#contactGrid [data-email]').each(function() {
                const name  = $(this).data('name')  || '';
                const email = $(this).data('email') || '';
                const bank  = $(this).data('bank')  || '';
                const match = !term ||
                    name.toLowerCase().includes(term) ||
                    email.toLowerCase().includes(term) ||
                    bank.toLowerCase().includes(term);
                $(this).toggleClass('d-none', !match);
            });

            // Mensaje si no hay resultados
            const visible = $('#contactGrid [data-email]:not(.d-none)').length;
            $('#contactNoResults').remove();
            if (term && visible === 0) {
                $('#contactGrid').append(
                    '<p id="contactNoResults" class="text-center text-muted small py-3 mb-0">' +
                    '<i class="fas fa-search me-1"></i>Sin resultados para "' + term + '"</p>'
                );
            }
        });

        // Pulse en botones rápidos
        $(document).on('click', '.btn-quick', function() {
            $(this).addClass('tapped');
            setTimeout(() => $(this).removeClass('tapped'), 180);
        });
    },

    renderContactGrid(contacts, userId) {
        if (contacts.length === 0) {
            return `
                <div class="text-center py-4 border rounded-3 text-muted">
                    <i class="fas fa-user-friends fs-2 d-block mb-2 opacity-50"></i>
                    <p class="small mb-0">Sin contactos. Agrega uno con el botón de arriba.</p>
                </div>`;
        }
        return `<div class="d-flex flex-column gap-2">
            ${contacts.map(c => `
                <div class="d-flex align-items-center gap-3 p-3 rounded-3 border border-2"
                    style="cursor:pointer;transition:all .15s;"
                    data-id="${c.id}" data-email="${c.email}" data-name="${c.name}" data-bank="${c.bank || ''}"
                    onclick="AppManager.selectContactCard(this)">
                    <div class="contact-avatar flex-shrink-0">${c.name.charAt(0).toUpperCase()}</div>
                    <div class="flex-grow-1 overflow-hidden">
                        <div class="fw-semibold text-truncate" style="font-size:.875rem;">${c.name}</div>
                        <div class="text-muted text-truncate" style="font-size:.72rem;">${c.email}</div>
                        ${c.bank ? `<span class="badge bg-primary bg-opacity-10 text-primary fw-semibold mt-1" style="font-size:.65rem;">${c.bank}</span>` : ''}
                    </div>
                    <div class="d-flex gap-1 flex-shrink-0" onclick="event.stopPropagation()">
                        <button type="button" class="btn-icon edit"
                            title="Editar" onclick="AppManager.editContact(${c.id}, ${userId})">
                            <i class="fas fa-pen"></i>
                        </button>
                        <button type="button" class="btn-icon delete"
                            title="Eliminar" onclick="AppManager.deleteContactItem(${c.id}, ${userId})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                    <i class="fas fa-circle-check text-primary contact-check flex-shrink-0" style="opacity:0;"></i>
                </div>`).join('')}
        </div>`;
    },

    selectContactCard(el) {
        document.querySelectorAll('#contactGrid [data-email]').forEach(card => {
            card.classList.remove('border-primary', 'bg-primary', 'bg-opacity-10');
            card.querySelector('.contact-check').style.opacity = '0';
        });
        el.classList.add('border-primary', 'bg-primary', 'bg-opacity-10');
        el.querySelector('.contact-check').style.opacity = '1';
        document.getElementById('selectedContactEmail').value = el.dataset.email;
        document.getElementById('selectedContactName').value  = el.dataset.name;
        document.getElementById('selectedContactBank').value  = el.dataset.bank || '';
    },

    openContactModal() {
        document.getElementById('contactEditId').value   = '';
        document.getElementById('newContactName').value  = '';
        document.getElementById('newContactEmail').value = '';
        document.getElementById('newContactBank').value  = '';
        document.getElementById('contactModalIcon').className  = 'fas fa-user-plus text-primary me-2';
        document.getElementById('contactModalTitle').textContent = 'Nuevo contacto';
        new bootstrap.Modal(document.getElementById('contactModal')).show();
    },

    editContact(contactId, userId) {
        const contacts = StorageManager.getUserContacts(userId);
        const c = contacts.find(x => x.id === contactId);
        if (!c) return;
        document.getElementById('contactEditId').value   = c.id;
        document.getElementById('newContactName').value  = c.name;
        document.getElementById('newContactEmail').value = c.email;
        document.getElementById('newContactBank').value  = c.bank || '';
        document.getElementById('contactModalIcon').className  = 'fas fa-user-edit text-primary me-2';
        document.getElementById('contactModalTitle').textContent = 'Editar contacto';
        new bootstrap.Modal(document.getElementById('contactModal')).show();
    },

    saveContact(userId) {
        const editId = document.getElementById('contactEditId').value;
        const name   = document.getElementById('newContactName').value.trim();
        const email  = document.getElementById('newContactEmail').value.trim();
        const bank   = document.getElementById('newContactBank').value.trim();

        if (!name || !email) { UIHelpers.showAlert('Completa nombre y correo', 'danger'); return; }
        if (!AuthManager.isValidEmail(email)) { UIHelpers.showAlert('Correo no válido', 'danger'); return; }

        if (editId) {
            StorageManager.updateContact(Number(editId), { name, email, bank });
            UIHelpers.showAlert('Contacto actualizado', 'success');
        } else {
            StorageManager.addContact(userId, name, email, bank);
            UIHelpers.showAlert('Contacto agregado', 'success');
        }

        bootstrap.Modal.getInstance(document.getElementById('contactModal')).hide();

        const contacts = StorageManager.getUserContacts(userId);
        document.getElementById('contactGrid').innerHTML = this.renderContactGrid(contacts, userId);

        const targetEmail = email;
        const newCard = [...document.querySelectorAll('#contactGrid [data-email]')]
            .find(c => c.dataset.email === targetEmail);
        if (newCard) this.selectContactCard(newCard);
    },

    deleteContactItem(contactId, userId) {
        if (!confirm('¿Eliminar este contacto?')) return;
        const selectedEmail = document.getElementById('selectedContactEmail').value;
        const contacts = StorageManager.getUserContacts(userId);
        const target = contacts.find(c => c.id === contactId);

        StorageManager.deleteContact(contactId);
        UIHelpers.showAlert('Contacto eliminado', 'success');

        const updated = StorageManager.getUserContacts(userId);
        document.getElementById('contactGrid').innerHTML = this.renderContactGrid(updated, userId);

        if (target && target.email === selectedEmail) {
            document.getElementById('selectedContactEmail').value = '';
            document.getElementById('selectedContactName').value  = '';
            document.getElementById('selectedContactBank').value  = '';
        }
    },

    handleSendMoney(event, userId) {
        event.preventDefault();
        const email       = document.getElementById('selectedContactEmail').value;
        const name        = document.getElementById('selectedContactName').value;
        const amount      = parseFloat(document.getElementById('transferAmount').value);
        const description = document.getElementById('transferDescription').value || 'Transferencia a ' + name;

        if (!email || !name) { UIHelpers.showAlert('Selecciona un contacto', 'danger'); return; }
        if (!amount || amount <= 0) { UIHelpers.showAlert('Ingresa un monto válido', 'danger'); return; }

        const user = AuthManager.getCurrentUser();
        if (user.balance < amount) { UIHelpers.showAlert('Fondos insuficientes', 'danger'); return; }

        StorageManager.updateUserBalance(userId, user.balance - amount);
        StorageManager.addTransaction({ userId, type: 'transfer', amount, recipientName: name, recipientEmail: email, description });

        UIHelpers.showAlert('¡Transferencia realizada exitosamente!', 'success');
        setTimeout(() => { window.location.href = 'menu.html'; }, 1200);
    },

    // ── Historial ────────────────────────────────────────────────────

    initTransactionsPage() {
        const user      = AuthManager.getCurrentUser();
        const txs       = StorageManager.getUserTransactions(user.id);
        const container = document.getElementById('app-container');
        if (!container) return;

        const totalIn  = txs.filter(t => t.type === 'deposit').reduce((s, t) => s + t.amount, 0);
        const totalOut = txs.filter(t => t.type !== 'deposit').reduce((s, t) => s + t.amount, 0);

        const badgeClass = { deposit: 'bg-success-subtle text-success', transfer: 'bg-primary-subtle text-primary', withdrawal: 'bg-warning-subtle text-warning' };

        container.innerHTML = `
            <div class="container py-4">

                <!-- Stats -->
                <div class="row g-3 mb-4">
                    <div class="col-4 slide-up d1">
                        <div class="card border-0 shadow-sm rounded-4 p-3 text-center">
                            <div class="text-muted fw-semibold text-uppercase mb-1" style="font-size:.68rem;letter-spacing:.5px;">Ingresos</div>
                            <div class="fw-bold text-success stat-money" data-target="${totalIn}" style="font-size:1rem;">+$0</div>
                        </div>
                    </div>
                    <div class="col-4 slide-up d2">
                        <div class="card border-0 shadow-sm rounded-4 p-3 text-center">
                            <div class="text-muted fw-semibold text-uppercase mb-1" style="font-size:.68rem;letter-spacing:.5px;">Egresos</div>
                            <div class="fw-bold text-danger stat-money" data-target="${totalOut}" style="font-size:1rem;">−$0</div>
                        </div>
                    </div>
                    <div class="col-4 slide-up d3">
                        <div class="card border-0 shadow-sm rounded-4 p-3 text-center">
                            <div class="text-muted fw-semibold text-uppercase mb-1" style="font-size:.68rem;letter-spacing:.5px;">Total</div>
                            <div class="fw-bold text-primary stat-count" data-target="${txs.length}" style="font-size:1rem;">0</div>
                        </div>
                    </div>
                </div>

                <!-- Lista -->
                <div class="card border-0 shadow-sm rounded-4 fade-in d2">
                    <div class="card-header bg-white border-0 py-3 px-4 rounded-top-4">
                        <div class="d-flex justify-content-between align-items-center mb-2">
                            <h6 class="mb-0 fw-bold">Historial de transacciones</h6>
                            <a href="menu.html" class="btn btn-sm btn-outline-secondary rounded-pill px-3 fw-semibold" style="font-size:.78rem;">
                                <i class="fas fa-arrow-left me-1"></i>Volver
                            </a>
                        </div>
                        <div class="input-group input-group-sm">
                            <span class="input-group-text bg-light border-end-0"><i class="fas fa-search text-muted" style="font-size:.75rem;"></i></span>
                            <input type="text" id="txSearch" class="form-control bg-light border-start-0 rounded-end-3"
                                placeholder="Buscar por nombre o descripción…" style="font-size:.82rem;">
                        </div>
                    </div>
                    <div class="card-body p-0 pb-2">
                        ${txs.length === 0
                            ? `<div class="text-center py-5 text-muted">
                                    <i class="fas fa-receipt fs-1 d-block mb-3 opacity-50"></i>
                                    <h6 class="fw-bold text-secondary">Sin transacciones</h6>
                                    <p class="small mb-3">Realiza tu primer depósito o transferencia</p>
                                    <button class="btn btn-primary btn-sm rounded-pill px-4 fw-bold"
                                        onclick="AppManager.navigateToPage('deposit.html')">
                                        <i class="fas fa-plus me-1"></i>Hacer un depósito
                                    </button>
                               </div>`
                            : txs.map(tx => `
                                <div class="tx-row d-flex align-items-center gap-3 px-4 py-3 border-bottom" style="display:none!important;">
                                    <div class="grad-icon ${tx.type}">
                                        <i class="${UIHelpers.getTransactionIcon(tx.type)}"></i>
                                    </div>
                                    <div class="flex-grow-1 overflow-hidden">
                                        <div class="fw-semibold text-truncate" style="font-size:.875rem;">
                                            ${tx.recipientName || tx.description || UIHelpers.getTransactionDescription(tx.type)}
                                        </div>
                                        <div class="text-muted" style="font-size:.72rem;">${UIHelpers.formatDate(tx.date)}</div>
                                    </div>
                                    <div class="text-end flex-shrink-0">
                                        <div class="fw-bold ${tx.type === 'deposit' ? 'text-success' : 'text-danger'}" style="font-size:.9rem;">
                                            ${tx.type === 'deposit' ? '+' : '−'}${UIHelpers.formatMoney(tx.amount)}
                                        </div>
                                        <span class="badge rounded-pill ${badgeClass[tx.type] || ''}" style="font-size:.67rem;">
                                            ${UIHelpers.getTransactionDescription(tx.type)}
                                        </span>
                                    </div>
                                </div>`).join('')
                        }
                    </div>
                </div>

            </div>`;

        // jQuery: stats count-up
        $('.stat-money').each(function() {
            const $el  = $(this);
            const isIn = $el.hasClass('text-success');
            const end  = parseFloat($el.data('target')) || 0;
            $({ n: 0 }).animate({ n: end }, {
                duration: 900, easing: 'swing',
                step(now) { $el.text((isIn ? '+' : '−') + UIHelpers.formatMoney(now)); },
                complete() { $el.text((isIn ? '+' : '−') + UIHelpers.formatMoney(end)); }
            });
        });
        $('.stat-count').each(function() {
            const $el = $(this);
            const end = parseInt($el.data('target')) || 0;
            $({ n: 0 }).animate({ n: end }, {
                duration: 700, easing: 'swing',
                step(now) { $el.text(Math.floor(now)); },
                complete() { $el.text(end); }
            });
        });

        // jQuery: filas en cascada
        $('.tx-row').each(function(i) {
            $(this).delay(i * 80).fadeIn(280);
        });

        // jQuery: búsqueda en tiempo real
        $('#txSearch').on('keyup', function() {
            const term = $(this).val().toLowerCase().trim();
            $('.tx-row').each(function() {
                $(this).toggle(term === '' || $(this).text().toLowerCase().includes(term));
            });
        });
    },

    // ── Cuentas bancarias (CRUD) ─────────────────────────────────────

    initAccountsPage() {
        const user      = AuthManager.getCurrentUser();
        const container = document.getElementById('app-container');
        if (!container) return;

        container.innerHTML = `
            <div class="container py-4">

                <!-- Encabezado -->
                <div class="d-flex align-items-center justify-content-between mb-4 fade-in">
                    <div>
                        <h4 class="text-white fw-bold mb-1" style="letter-spacing:-.3px;">Cuentas bancarias</h4>
                        <p class="text-white-50 small mb-0">Administra tus cuentas para depósitos</p>
                    </div>
                    <button class="btn btn-light fw-bold rounded-3 shadow-sm"
                        onclick="AppManager.openAccountModal()">
                        <i class="fas fa-plus me-2"></i>Agregar
                    </button>
                </div>

                <!-- Lista -->
                <div id="accountsList">
                    ${this.renderAccountsList(StorageManager.getUserAccounts(user.id))}
                </div>

                <!-- Modal agregar / editar -->
                <div class="modal fade" id="accountModal" tabindex="-1" aria-labelledby="accountModalTitle" aria-hidden="true">
                    <div class="modal-dialog modal-dialog-centered">
                        <div class="modal-content border-0 rounded-4 shadow-lg">
                            <div class="modal-header border-0 pb-0 px-4 pt-4">
                                <h5 class="modal-title fw-bold" id="accountModalTitle">Agregar cuenta</h5>
                                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button>
                            </div>
                            <div class="modal-body px-4">
                                <form id="accountForm" novalidate>
                                    <input type="hidden" id="editAccountId">

                                    <div class="mb-3">
                                        <label for="accBank" class="form-label fw-semibold text-uppercase text-secondary" style="font-size:.72rem;letter-spacing:.5px;">Banco</label>
                                        <select class="form-select rounded-3" id="accBank" required>
                                            <option value="">Selecciona un banco…</option>
                                            <option>Bancolombia</option>
                                            <option>Nequi</option>
                                            <option>Daviplata</option>
                                            <option>Davivienda</option>
                                            <option>Banco de Bogotá</option>
                                            <option>BBVA Colombia</option>
                                            <option>Banco Caja Social</option>
                                            <option>Banco de Occidente</option>
                                            <option>Scotiabank Colpatria</option>
                                            <option>Otro</option>
                                        </select>
                                    </div>

                                    <div class="mb-3">
                                        <label for="accNumber" class="form-label fw-semibold text-uppercase text-secondary" style="font-size:.72rem;letter-spacing:.5px;">Número de cuenta</label>
                                        <input type="text" class="form-control rounded-3" id="accNumber"
                                            placeholder="Ej: 123-456789-00" required>
                                    </div>

                                    <div class="mb-3">
                                        <label for="accType" class="form-label fw-semibold text-uppercase text-secondary" style="font-size:.72rem;letter-spacing:.5px;">Tipo de cuenta</label>
                                        <select class="form-select rounded-3" id="accType" required>
                                            <option value="">Selecciona el tipo…</option>
                                            <option value="Ahorros">Ahorros</option>
                                            <option value="Corriente">Corriente</option>
                                        </select>
                                    </div>

                                    <div class="mb-1">
                                        <label for="accHolder" class="form-label fw-semibold text-uppercase text-secondary" style="font-size:.72rem;letter-spacing:.5px;">Titular</label>
                                        <input type="text" class="form-control rounded-3" id="accHolder"
                                            placeholder="Nombre del titular" required>
                                    </div>
                                </form>
                            </div>
                            <div class="modal-footer border-0 px-4 pb-4">
                                <button type="button" class="btn btn-outline-secondary rounded-3 fw-semibold"
                                    data-bs-dismiss="modal">Cancelar</button>
                                <button type="button" class="btn btn-primary rounded-3 fw-bold px-4"
                                    onclick="AppManager.saveAccount(${user.id})">
                                    <i class="fas fa-save me-2"></i>Guardar
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

            </div>`;
    },

    renderAccountsList(accounts) {
        if (accounts.length === 0) {
            return `
                <div class="card border-0 shadow-sm rounded-4 fade-in">
                    <div class="card-body text-center py-5 text-muted">
                        <i class="fas fa-university fs-1 d-block mb-3 opacity-50"></i>
                        <h6 class="fw-bold text-secondary">Sin cuentas registradas</h6>
                        <p class="small mb-3">Agrega una cuenta bancaria para facilitar tus depósitos</p>
                        <button class="btn btn-primary btn-sm rounded-pill px-4 fw-bold"
                            onclick="AppManager.openAccountModal()">
                            <i class="fas fa-plus me-1"></i>Agregar cuenta
                        </button>
                    </div>
                </div>`;
        }

        return `<div class="row g-3">
            ${accounts.map(acc => `
                <div class="col-md-6 fade-in">
                    <div class="card border-0 shadow-sm rounded-4 h-100">
                        <div class="card-body p-4">
                            <div class="d-flex align-items-start justify-content-between mb-3">
                                <div class="d-flex align-items-center gap-3">
                                    <div class="grad-icon transfer">
                                        <i class="fas fa-university"></i>
                                    </div>
                                    <div>
                                        <div class="fw-bold" style="font-size:.95rem;">${acc.bankName}</div>
                                        <span class="badge rounded-pill bg-primary bg-opacity-10 text-primary" style="font-size:.68rem;">
                                            ${acc.accountType}
                                        </span>
                                    </div>
                                </div>
                                <div class="d-flex gap-2">
                                    <button class="btn btn-sm btn-outline-secondary rounded-3"
                                        onclick="AppManager.openAccountModal(${acc.id})" title="Editar">
                                        <i class="fas fa-pen"></i>
                                    </button>
                                    <button class="btn btn-sm btn-outline-danger rounded-3"
                                        onclick="AppManager.confirmDeleteAccount(${acc.id})" title="Eliminar">
                                        <i class="fas fa-trash"></i>
                                    </button>
                                </div>
                            </div>
                            <div class="bg-body-secondary rounded-3 p-3">
                                <div class="d-flex justify-content-between small mb-2">
                                    <span class="text-muted">Número</span>
                                    <span class="fw-semibold font-monospace">****${acc.accountNumber.replace(/\D/g,'').slice(-4)}</span>
                                </div>
                                <div class="d-flex justify-content-between small">
                                    <span class="text-muted">Titular</span>
                                    <span class="fw-semibold">${acc.holderName}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>`).join('')}
        </div>`;
    },

    openAccountModal(accountId = null) {
        document.getElementById('accountForm').reset();
        document.getElementById('editAccountId').value = '';
        document.getElementById('accountModalTitle').textContent = 'Agregar cuenta';

        if (accountId) {
            const acc = StorageManager.getAccountById(accountId);
            if (acc) {
                document.getElementById('accountModalTitle').textContent = 'Editar cuenta';
                document.getElementById('editAccountId').value = acc.id;
                document.getElementById('accBank').value   = acc.bankName;
                document.getElementById('accNumber').value = acc.accountNumber;
                document.getElementById('accType').value   = acc.accountType;
                document.getElementById('accHolder').value = acc.holderName;
            }
        } else {
            const user = AuthManager.getCurrentUser();
            document.getElementById('accHolder').value = user.name;
        }

        new bootstrap.Modal(document.getElementById('accountModal')).show();
    },

    saveAccount(userId) {
        const id     = document.getElementById('editAccountId').value;
        const bank   = document.getElementById('accBank').value;
        const number = document.getElementById('accNumber').value.trim();
        const type   = document.getElementById('accType').value;
        const holder = document.getElementById('accHolder').value.trim();

        if (!bank || !number || !type || !holder) {
            UIHelpers.showAlert('Completa todos los campos', 'danger');
            return;
        }

        if (id) {
            StorageManager.updateAccount(parseInt(id), { bankName: bank, accountNumber: number, accountType: type, holderName: holder });
            UIHelpers.showAlert('Cuenta actualizada correctamente', 'success');
        } else {
            StorageManager.addAccount(userId, bank, number, type, holder);
            UIHelpers.showAlert('Cuenta agregada correctamente', 'success');
        }

        bootstrap.Modal.getInstance(document.getElementById('accountModal')).hide();
        document.getElementById('accountsList').innerHTML =
            this.renderAccountsList(StorageManager.getUserAccounts(userId));
    },

    confirmDeleteAccount(accountId) {
        if (!confirm('¿Eliminar esta cuenta bancaria?')) return;
        StorageManager.deleteAccount(accountId);
        UIHelpers.showAlert('Cuenta eliminada', 'warning');
        const user = AuthManager.getCurrentUser();
        document.getElementById('accountsList').innerHTML =
            this.renderAccountsList(StorageManager.getUserAccounts(user.id));
    },

    navigateToPage(page) {
        window.location.href = page;
    }
};

// ── Inicialización ──────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
    AppManager.init();

    // Modal de confirmación de logout
    document.body.insertAdjacentHTML('beforeend', `
        <div class="modal fade" id="logoutModal" tabindex="-1" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered modal-sm">
                <div class="modal-content border-0 rounded-4 shadow-lg">
                    <div class="modal-body text-center p-4">
                        <div class="grad-icon-lg transfer mx-auto mb-3">
                            <i class="fas fa-sign-out-alt"></i>
                        </div>
                        <h6 class="fw-bold mb-1">¿Cerrar sesión?</h6>
                        <p class="text-muted small mb-4">Deberás iniciar sesión nuevamente para acceder.</p>
                        <div class="d-flex gap-2">
                            <button type="button"
                                class="btn btn-outline-secondary rounded-3 flex-fill fw-semibold"
                                data-bs-dismiss="modal">Cancelar</button>
                            <button type="button"
                                class="btn btn-danger rounded-3 flex-fill fw-bold"
                                id="confirmLogoutBtn">
                                <i class="fas fa-sign-out-alt me-1"></i>Salir
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>`);

    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            new bootstrap.Modal(document.getElementById('logoutModal')).show();
        });
    }

    document.getElementById('confirmLogoutBtn').addEventListener('click', () => {
        AuthManager.logout();
        window.location.href = '../index.html';
    });
});

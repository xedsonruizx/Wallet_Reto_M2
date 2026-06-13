/**
 * Gestión de autenticación
 * Maneja login, registro y validación de sesiones
 */

const AuthManager = {
    /**
     * Realiza el login del usuario
     */
    login(email, password) {
        const user = StorageManager.getUserByCredentials(email, password);
        
        if (!user) {
            return {
                success: false,
                message: 'Email o contraseña incorrectos'
            };
        }

        StorageManager.setCurrentUser(user);
        return {
            success: true,
            user: user,
            message: 'Bienvenido ' + user.name
        };
    },

    /**
     * Realiza el registro de un nuevo usuario
     */
    register(email, password, name, confirmPassword) {
        // Validaciones
        if (!email || !password || !name || !confirmPassword) {
            return {
                success: false,
                message: 'Todos los campos son requeridos'
            };
        }

        if (password !== confirmPassword) {
            return {
                success: false,
                message: 'Las contraseñas no coinciden'
            };
        }

        if (password.length < 6) {
            return {
                success: false,
                message: 'La contraseña debe tener al menos 6 caracteres'
            };
        }

        if (!this.isValidEmail(email)) {
            return {
                success: false,
                message: 'El email no es válido'
            };
        }

        const result = StorageManager.registerUser(email, password, name);
        
        if (result.success) {
            StorageManager.setCurrentUser(result.user);
        }

        return result;
    },

    /**
     * Realiza el logout del usuario
     */
    logout() {
        StorageManager.clearCurrentUser();
        return { success: true, message: 'Sesión cerrada correctamente' };
    },

    /**
     * Verifica si el usuario está autenticado
     */
    isAuthenticated() {
        return StorageManager.getCurrentUser() !== null;
    },

    /**
     * Obtiene el usuario actual autenticado
     */
    getCurrentUser() {
        return StorageManager.getCurrentUser();
    },

    /**
     * Valida el formato de un email
     */
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
};

/**
 * Funciones de utilidad para la interfaz
 */
const UIHelpers = {
    /**
     * Muestra una notificación tipo toast en la esquina superior derecha
     */
    showAlert(message, type = 'info') {
        const icons = { success: 'fa-check-circle', danger: 'fa-exclamation-circle', warning: 'fa-exclamation-triangle', info: 'fa-info-circle' };
        const icon  = icons[type] || icons.info;

        const toast = document.createElement('div');
        toast.className = `alert alert-${type} alert-dismissible fade show`;
        toast.setAttribute('role', 'alert');
        toast.style.cssText = `
            position: fixed;
            top: 1rem;
            right: 1rem;
            z-index: 9999;
            min-width: 280px;
            max-width: 380px;
            box-shadow: 0 8px 32px rgba(0,0,0,0.14);
            border: none;
            border-radius: 14px;
            font-weight: 600;
            font-size: 0.875rem;
            padding: 0.9rem 1.1rem;
        `;
        toast.innerHTML = `
            <i class="fas ${icon} me-2"></i>${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;

        document.body.appendChild(toast);
        setTimeout(() => { if (toast.parentNode) toast.remove(); }, 4000);
    },

    /**
     * Formatea una cantidad de dinero
     */
    formatMoney(amount) {
        return new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 2
        }).format(amount);
    },

    /**
     * Formatea una fecha
     */
    formatDate(date) {
        if (typeof date === 'string') {
            date = new Date(date);
        }
        
        return new Intl.DateTimeFormat('es-CO', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        }).format(date);
    },

    /**
     * Valida un campo de formulario
     */
    validateField(value, rules = {}) {
        const errors = [];

        if (rules.required && !value) {
            errors.push('Este campo es requerido');
        }

        if (rules.minLength && value.length < rules.minLength) {
            errors.push(`Mínimo ${rules.minLength} caracteres`);
        }

        if (rules.email && !AuthManager.isValidEmail(value)) {
            errors.push('Email inválido');
        }

        if (rules.numeric && isNaN(value)) {
            errors.push('Debe ser un número');
        }

        if (rules.positive && parseFloat(value) <= 0) {
            errors.push('Debe ser un número positivo');
        }

        return {
            isValid: errors.length === 0,
            errors: errors
        };
    },

    /**
     * Obtiene el icono para un tipo de transacción
     */
    getTransactionIcon(type) {
        const icons = {
            'deposit': 'fas fa-arrow-down',
            'withdrawal': 'fas fa-arrow-up',
            'transfer': 'fas fa-exchange-alt'
        };
        return icons[type] || 'fas fa-history';
    },

    /**
     * Obtiene el texto descriptivo para un tipo de transacción
     */
    getTransactionDescription(type) {
        const descriptions = {
            'deposit': 'Depósito',
            'withdrawal': 'Retiro',
            'transfer': 'Transferencia'
        };
        return descriptions[type] || 'Transacción';
    },

    /**
     * Redirige a una página
     */
    redirect(page) {
        window.location.href = '../pages/' + page;
    },

    /**
     * Carga una página en el contenedor principal
     */
    loadPage(filePath) {
        fetch(filePath)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Error al cargar la página');
                }
                return response.text();
            })
            .then(html => {
                const container = document.getElementById('app-container');
                if (container) {
                    container.innerHTML = html;
                }
            })
            .catch(error => {
                console.error('Error:', error);
                UIHelpers.showAlert('Error al cargar la página', 'danger');
            });
    }
};


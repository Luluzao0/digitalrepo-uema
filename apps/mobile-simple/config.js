/**
 * Configuração de Ambiente do App Mobile
 * 
 * IMPORTANTE: Altere o MACHINE_IP para o IP da sua máquina
 * Você pode descobrir rodando: ipconfig (Windows) ou ifconfig (Mac/Linux)
 * 
 * Procure pela linha "Endereço IPv4" na conexão WiFi ativa
 * Exemplo: 192.168.15.8
 */

export const API_CONFIG = {
  // ⚠️ ALTERE AQUI: Seu IP da máquina (para celular físico)
  MACHINE_IP: '192.168.15.8',
  
  // Porta do backend
  BACKEND_PORT: 5000,
  
  // URLs configuradas automaticamente
  get API_URL() {
    // Em dev com iOS/Android físico, usar IP da máquina
    return `http://${this.MACHINE_IP}:${this.BACKEND_PORT}/api`;
  },
  
  get HEALTH_CHECK_URL() {
    return `http://${this.MACHINE_IP}:${this.BACKEND_PORT}/health`;
  },
  
  // Timeout padrão para requisições (em ms)
  REQUEST_TIMEOUT: 30000,
};

export default API_CONFIG;

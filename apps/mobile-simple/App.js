import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, TextInput, Alert, Platform } from 'react-native';
import { useState } from 'react';
import API_CONFIG from './config';

// Usar configuração do arquivo config.js
const API_URL = API_CONFIG.API_URL;

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('admin@uema.br');
  const [password, setPassword] = useState('Admin@2024');
  const [user, setUser] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState(null);

  // Testar conexão com o servidor ao iniciar o app
  const testConnection = async () => {
    console.log(`🧪 Testando conexão com ${API_URL}/test`);
    console.log(`📱 Plataforma: ${Platform.OS}`);
    console.log(`🔧 Modo dev: ${__DEV__}`);
    try {
      const response = await fetch(`${API_URL}/test`);
      const data = await response.json();
      console.log(`✅ Servidor está respondendo:`, data);
      setConnectionStatus('connected');
    } catch (error) {
      console.error(`❌ Servidor não está respondendo:`, error.message);
      setConnectionStatus('disconnected');
    }
  };

  const handleLogin = async () => {
    setLoading(true);
    console.log(`🔐 Tentando login em: ${API_URL}/auth/login`);
    console.log(`📧 Email: ${email}`);
    
    // Criar um AbortController com timeout de 30 segundos
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000);
    
    try {
      console.log(`⏱️ Enviando requisição POST...`);
      const startTime = Date.now();
      
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
        signal: controller.signal,
      });
      
      const duration = Date.now() - startTime;
      console.log(`✓ Resposta recebida em ${duration}ms`);
      console.log(`📊 Status da resposta: ${response.status}`);
      console.log(`📋 Headers:`, response.headers);
      
      const data = await response.json();
      console.log(`📦 Dados recebidos:`, data);
      
      if (response.ok) {
        console.log(`✅ Login bem-sucedido para: ${email}`);
        setUser(data.user);
        setIsLoggedIn(true);
        loadDocuments(data.token);
      } else {
        console.error(`❌ Erro no login (${response.status}):`, data);
        Alert.alert('Erro de Login', data.message || data.errors?.[0]?.msg || 'Login falhou');
      }
    } catch (error) {
      if (error.name === 'AbortError') {
        console.error(`⏱️ TIMEOUT: Requisição excedeu 30 segundos`);
        Alert.alert(
          'Timeout de Conexão',
          `Servidor não respondeu em tempo hábil.\n\nURL: ${API_URL}\n\nVerifique:\n1. Backend rodando?\n2. Porta 5000 aberta?\n3. Rede conectada?`
        );
      } else {
        console.error(`🚨 Erro de conexão:`, error.message);
        console.error(`Detalhes:`, error);
        Alert.alert(
          'Erro de Conexão',
          `Não foi possível conectar a ${API_URL}\n\nErro: ${error.message}\n\nDica: Clique em "Testar Conexão" para diagnóstico`
        );
      }
    } finally {
      clearTimeout(timeoutId);
      setLoading(false);
    }
  };

  const loadDocuments = async (token) => {
    try {
      console.log(`📄 Carregando documentos com token...`);
      const response = await fetch(`${API_URL}/documents`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      console.log(`📊 Status: ${response.status}`);
      const data = await response.json();
      console.log(`📦 Documentos recebidos:`, data);
      
      // Tentar diferentes estruturas de resposta
      let docsArray = [];
      if (Array.isArray(data)) {
        docsArray = data;
      } else if (data.data && Array.isArray(data.data)) {
        docsArray = data.data;
      } else if (data.documents && Array.isArray(data.documents)) {
        docsArray = data.documents;
      } else {
        console.warn(`⚠️ Estrutura de documentos não reconhecida:`, data);
        docsArray = [];
      }
      
      console.log(`✅ ${docsArray.length} documentos carregados`);
      setDocuments(docsArray);
    } catch (error) {
      console.error('❌ Erro ao carregar documentos:', error);
      setDocuments([]);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setDocuments([]);
    setPassword('');
  };

  // TELA DE LOGIN
  if (!isLoggedIn) {
    return (
      <View style={styles.container}>
        <StatusBar style="auto" />
        
        <View style={styles.header}>
          <Text style={styles.logo}>UEMA</Text>
          <Text style={styles.title}>DigitalRepo</Text>
          <Text style={styles.subtitle}>Sistema de Repositório Digital</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>E-mail</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            placeholder="Digite seu e-mail"
            editable={!loading}
          />

          <Text style={styles.label}>Senha</Text>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            placeholder="Digite sua senha"
            editable={!loading}
          />

          <TouchableOpacity 
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleLogin}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? 'Entrando...' : 'Entrar'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.testButton, connectionStatus === 'connected' ? styles.testButtonSuccess : styles.testButtonError]}
            onPress={testConnection}
            disabled={loading}
          >
            <Text style={styles.testButtonText}>
              {connectionStatus === null ? '🧪 Testar Conexão' : connectionStatus === 'connected' ? '✅ Conectado' : '❌ Desconectado'}
            </Text>
          </TouchableOpacity>

          <Text style={styles.hint}>
            Credenciais padrão:{'\n'}
            Email: admin@uema.br{'\n'}
            Senha: Admin@2024
          </Text>
        </View>
      </View>
    );
  }

  // TELA PRINCIPAL (após login)
  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      
      {/* Header */}
      <View style={styles.headerBar}>
        <View>
          <Text style={styles.welcome}>Olá, {user?.name?.split(' ')[0]}</Text>
          <Text style={styles.sector}>{user?.sector}</Text>
        </View>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
          <Text style={styles.logoutText}>Sair</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {/* Estatísticas */}
        <View style={styles.statsContainer}>
          <View style={[styles.statCard, { borderLeftColor: '#1e40af' }]}>
            <Text style={styles.statNumber}>{Array.isArray(documents) ? documents.length : 0}</Text>
            <Text style={styles.statLabel}>Documentos</Text>
          </View>
          <View style={[styles.statCard, { borderLeftColor: '#16a34a' }]}>
            <Text style={styles.statNumber}>--</Text>
            <Text style={styles.statLabel}>Processos</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>📄 Documentos Recentes</Text>
        
        {!Array.isArray(documents) || documents.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>Nenhum documento encontrado</Text>
            <Text style={styles.emptyHint}>Os documentos aparecerão aqui quando cadastrados</Text>
          </View>
        ) : (
          Array.isArray(documents) && documents.slice(0, 10).map((doc) => (
            <View key={doc.id} style={styles.card}>
              <Text style={styles.cardTitle} numberOfLines={2}>{doc.title}</Text>
              <Text style={styles.cardSubtitle}>{doc.sector} • {doc.type}</Text>
              <View style={styles.cardFooter}>
                <View style={[styles.badge, { backgroundColor: getStatusColor(doc.status) }]}>
                  <Text style={styles.badgeText}>{getStatusLabel(doc.status)}</Text>
                </View>
                <Text style={styles.date}>
                  {new Date(doc.createdAt).toLocaleDateString('pt-BR')}
                </Text>
              </View>
            </View>
          ))
        )}

        <View style={styles.footer}>
          <Text style={styles.footerText}>DigitalRepo UEMA v1.0</Text>
          <Text style={styles.footerText}>© 2025 UEMA</Text>
        </View>
      </ScrollView>
    </View>
  );
}

// Funções auxiliares
function getStatusColor(status) {
  const colors = {
    approved: '#dcfce7',
    pending: '#fef3c7',
    rejected: '#fee2e2',
  };
  return colors[status] || '#f3f4f6';
}

function getStatusLabel(status) {
  const labels = {
    approved: 'Aprovado',
    pending: 'Pendente',
    rejected: 'Rejeitado',
  };
  return labels[status] || status;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 80,
  },
  logo: {
    fontSize: 56,
    fontWeight: 'bold',
    color: '#1e40af',
    marginBottom: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1e40af',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    paddingHorizontal: 40,
  },
  form: {
    flex: 1,
    padding: 24,
    paddingTop: 40,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 14,
    fontSize: 16,
    marginBottom: 16,
  },
  button: {
    backgroundColor: '#1e40af',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  testButton: {
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
    backgroundColor: '#e5e5e5',
    borderWidth: 1,
    borderColor: '#ccc',
  },
  testButtonSuccess: {
    backgroundColor: '#dcfce7',
    borderColor: '#16a34a',
  },
  testButtonError: {
    backgroundColor: '#fee2e2',
    borderColor: '#dc2626',
  },
  testButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  hint: {
    textAlign: 'center',
    color: '#666',
    fontSize: 12,
    marginTop: 20,
    lineHeight: 18,
  },
  headerBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 50,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e5e5',
  },
  welcome: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  sector: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  logoutButton: {
    padding: 8,
    paddingHorizontal: 12,
    backgroundColor: '#fee2e2',
    borderRadius: 6,
  },
  logoutText: {
    color: '#dc2626',
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  statsContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    padding: 16,
    paddingBottom: 8,
  },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e5e5',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 12,
    color: '#1e40af',
    fontWeight: '600',
  },
  date: {
    fontSize: 12,
    color: '#999',
  },
  emptyState: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    marginBottom: 8,
  },
  emptyHint: {
    fontSize: 14,
    color: '#bbb',
    textAlign: 'center',
  },
  footer: {
    padding: 40,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
});

import React from 'react';
import { StyleSheet, Text, View, Image, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  const handleLinkedInPress = () => {
    Linking.openURL('https://linkedin.com/in/pedroenricocaribe');
  };

  const handleGitHubPress = () => {
    Linking.openURL('https://github.com/pedrocaribe06');
  };

  return (
    <ScrollView style={styles.container}>
      <StatusBar style="auto" />

      {/* Cabeçalho */}
      <View style={styles.header}>
        <Image
          source={require('./assets/perfil.png')}
          style={styles.profileImage}
        />
        <Text style={styles.name}>Pedro Enrico Pereira Caribé de Carvalho</Text>
        <Text style={styles.role}>Designer UX/UI</Text>
      </View>

      {/* Sobre mim */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Sobre mim</Text>
        <Text style={styles.sectionText}>
          Sou designer apaixonado por tecnologia e inovação que acredita que boas ideias merecem boas interfaces. 
          Atualmente, lidero o design de produtos em múltiplas frentes: 
          sou Chefe de Design e Co-fundador da FiveUp Corporation e NOOK Corporation.
          Busco sempre criar soluções que unem funcionalidade e estética.

          Estou cursando o Tecnólogo em Análise e Desenvolvimento de Sistemas, 
          o que me permite atuar na interseção entre design e desenvolvimento com mais fluidez.
        </Text>
      </View>

      {/* Experiências */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Experiências</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>CriticLevel</Text>
          <Text style={styles.cardSubtitle}>Co-fundador • 2024 - Atual</Text>
          <Text style={styles.cardText}>
            Startup focada em dar visibilidade a desenvolvedores de jogos indie
            através de uma plataforma de avaliação e comunidade gamer.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>FiveUp Corporation</Text>
          <Text style={styles.cardSubtitle}>CDO e Co-Fundador • 2024 - Atual</Text>
          <Text style={styles.cardText}>
            Desenvolvimento de soluções tecnológicas em diferentes setores,
            incluindo plataformas web e aplicativos móveis.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>NOOK Corporation</Text>
          <Text style={styles.cardSubtitle}>CDO e Co-Fundador • 2024 - Atual</Text>
          <Text style={styles.cardText}>
            Desenvolvimento de soluções tecnológicas em diferentes setores,
            incluindo plataformas web e aplicativos móveis.
          </Text>
        </View>
      </View>

      {/* Formação */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Formação</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Mediotec Senac Recife</Text>
          <Text style={styles.cardText}>FEV de 2022 - DEZ de 2024</Text>
          <Text style={styles.cardSubtitle}>
            Curso Técnico em Informática integrado ao Ensino Médio
          </Text>
          <Text style={styles.cardText}>
            Competências: Montagem e manutenção de computadores; Montagem de Redes e servidores; Desenvolvimento de Aplicativos Computacionais.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Faculdade Senac Pernambuco</Text>
          <Text style={styles.cardSubtitle}>
            Tecnologia em Análise e Desenvolvimento de Sistemas
          </Text>
          <Text style={styles.cardText}>2025 - Atual</Text>
        </View>
      </View>

      {/* Habilidades */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Habilidades</Text>
        <View style={styles.skillsContainer}>
          <Text style={styles.skill}>Figma</Text>
          <Text style={styles.skill}>HTML</Text>
          <Text style={styles.skill}>CSS</Text>
          <Text style={styles.skill}>JavaScript</Text>
          <Text style={styles.skill}>SQL</Text>
        </View>
      </View>

      {/* Contato */}
      <View style={[styles.section, { marginBottom: 60 }]}>
        <Text style={styles.sectionTitle}>Contato</Text>
        <Text style={styles.sectionText}>📍 Recife - PE</Text>
        <Text style={styles.sectionText}>📧 pedroenricocaribe15@gmail.com</Text>

        {/* Botões de links */}
        <View style={styles.socialContainer}>
          <TouchableOpacity onPress={handleLinkedInPress} style={styles.linkButton}>
            <Text style={styles.linkText}>💼 LinkedIn</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={handleGitHubPress} style={styles.linkButton}>
            <Text style={styles.linkText}>🐙 GitHub</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
  },
  header: {
    alignItems: 'center',
    marginTop: 50,
    marginBottom: 30,
  },
  profileImage: {
    width: 125,
    height: 125,
    borderRadius: 60,
    marginBottom: 10,
  },
  name: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  role: {
    fontSize: 16,
    fontWeight: '500',
    color: '#666',
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  sectionText: {
    fontSize: 15,
    color: '#333',
    lineHeight: 22,
  },
  card: {
    backgroundColor: '#fbfbfbff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    borderColor: '#acacacff',
    borderWidth: 0.5,
    shadowColor: '#000',
    shadowOpacity: 0.01,
    shadowRadius: 4,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#555',
    marginBottom: 4,
  },
  cardText: {
    fontSize: 14,
    color: '#333',
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  skill: {
    backgroundColor: '#e3e7ed',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    fontSize: 14,
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 15,
  },
  linkButton: {
    backgroundColor: '#0077b5',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  linkText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

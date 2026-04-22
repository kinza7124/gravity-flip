import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { StatusBar } from "expo-status-bar";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { ArrowLeft } from "lucide-react-native";

export default function TermsOfService() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <LinearGradient colors={["#0a0a0f", "#12121a", "#0d0d14"]} style={styles.background}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <ArrowLeft color="#00d4ff" size={24} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Terms of Service</Text>
          <View style={styles.placeholder} />
        </View>

        <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
          <Text style={styles.lastUpdated}>Last Updated: March 14, 2026</Text>

          <Text style={styles.sectionTitle}>1. Agreement to Terms</Text>
          <Text style={styles.paragraph}>
            By downloading, installing, or using Gravity Switch ("the Game"), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the Game.
          </Text>

          <Text style={styles.sectionTitle}>2. License Grant</Text>
          <Text style={styles.paragraph}>
            We grant you a limited, non-exclusive, non-transferable, revocable license to use the Game for your personal, non-commercial entertainment purposes on devices that you own or control.
          </Text>

          <Text style={styles.sectionTitle}>3. User Conduct</Text>
          <Text style={styles.paragraph}>
            You agree not to:{"\n"}
            • Modify, reverse engineer, or create derivative works of the Game{"\n"}
            • Use cheats, exploits, automation software, or bots{"\n"}
            • Interfere with other users' enjoyment of the Game{"\n"}
            • Use the Game for any illegal purpose
          </Text>

          <Text style={styles.sectionTitle}>4. Intellectual Property</Text>
          <Text style={styles.paragraph}>
            All content, features, and functionality of the Game, including but not limited to graphics, logos, code, and design, are owned by us and protected by international copyright, trademark, and other intellectual property laws.
          </Text>

          <Text style={styles.sectionTitle}>5. In-App Purchases</Text>
          <Text style={styles.paragraph}>
            Gravity Switch is a free-to-play game. Currently, we do not offer any in-app purchases. If this changes in the future, all purchases will be final and non-refundable except as required by applicable law.
          </Text>

          <Text style={styles.sectionTitle}>6. Disclaimer of Warranties</Text>
          <Text style={styles.paragraph}>
            THE GAME IS PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED. WE DO NOT WARRANT THAT THE GAME WILL BE UNINTERRUPTED, ERROR-FREE, OR FREE OF VIRUSES OR OTHER HARMFUL COMPONENTS.
          </Text>

          <Text style={styles.sectionTitle}>7. Limitation of Liability</Text>
          <Text style={styles.paragraph}>
            TO THE FULLEST EXTENT PERMITTED BY LAW, WE SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING FROM YOUR USE OF THE GAME.
          </Text>

          <Text style={styles.sectionTitle}>8. Termination</Text>
          <Text style={styles.paragraph}>
            We may terminate or suspend your access to the Game immediately, without prior notice, for any reason whatsoever, including breach of these Terms.
          </Text>

          <Text style={styles.sectionTitle}>9. Governing Law</Text>
          <Text style={styles.paragraph}>
            These Terms shall be governed by and construed in accordance with the laws of the jurisdiction in which the developer operates, without regard to its conflict of law provisions.
          </Text>

          <Text style={styles.sectionTitle}>10. Changes to Terms</Text>
          <Text style={styles.paragraph}>
            We reserve the right to modify these Terms at any time. We will notify users of significant changes by updating the "Last Updated" date. Your continued use of the Game after changes constitutes acceptance of the new Terms.
          </Text>

          <Text style={styles.sectionTitle}>11. Contact Information</Text>
          <Text style={styles.paragraph}>
            For questions about these Terms, please contact us at:{"\n"}
            kinzaafzal07122004@gmail.com
          </Text>

          <View style={styles.bottomPadding} />
        </ScrollView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 16,
  },
  backButton: {
    width: 44,
    height: 44,
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#ffffff",
    letterSpacing: 1,
  },
  placeholder: {
    width: 44,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 20,
  },
  lastUpdated: {
    fontSize: 13,
    color: "rgba(255, 255, 255, 0.5)",
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#00d4ff",
    marginTop: 24,
    marginBottom: 12,
  },
  paragraph: {
    fontSize: 15,
    color: "rgba(255, 255, 255, 0.8)",
    lineHeight: 24,
  },
  bottomPadding: {
    height: 40,
  },
});

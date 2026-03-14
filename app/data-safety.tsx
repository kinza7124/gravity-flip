import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { StatusBar } from "expo-status-bar";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { ArrowLeft, Shield, Database, Lock, Eye, Trash2 } from "lucide-react-native";

interface SafetyItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  status: "collected" | "not-collected" | "shared" | "encrypted";
}

function SafetyItem({ icon, title, description, status }: SafetyItemProps) {
  const statusColors = {
    collected: "#ff6b6b",
    "not-collected": "#51cf66",
    shared: "#ffd43b",
    encrypted: "#339af0",
  };

  const statusLabels = {
    collected: "Stored Locally",
    "not-collected": "Not Collected",
    shared: "Not Shared",
    encrypted: "Encrypted",
  };

  return (
    <View style={styles.safetyItem}>
      <View style={styles.iconContainer}>{icon}</View>
      <View style={styles.safetyContent}>
        <Text style={styles.safetyTitle}>{title}</Text>
        <Text style={styles.safetyDescription}>{description}</Text>
      </View>
      <View style={[styles.statusBadge, { backgroundColor: `${statusColors[status]}20` }]}>
        <Text style={[styles.statusText, { color: statusColors[status] }]}>{statusLabels[status]}</Text>
      </View>
    </View>
  );
}

export default function DataSafety() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <LinearGradient colors={["#0a0a0f", "#12121a", "#0d0d14"]} style={styles.background}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <ArrowLeft color="#00d4ff" size={24} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Data Safety</Text>
          <View style={styles.placeholder} />
        </View>

        <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
          <View style={styles.introBox}>
            <Shield color="#00d4ff" size={48} />
            <Text style={styles.introTitle}>Your Data is Safe</Text>
            <Text style={styles.introText}>
              Gravity Switch is designed with privacy in mind. We collect minimal data and store everything locally on your device.
            </Text>
          </View>

          <Text style={styles.sectionTitle}>Data Collection Summary</Text>

          <SafetyItem
            icon={<Database color="#00d4ff" size={24} />}
            title="Game Scores"
            description="Your best scores and game progress are stored only on your device using secure local storage."
            status="collected"
          />

          <SafetyItem
            icon={<Lock color="#00d4ff" size={24} />}
            title="Personal Information"
            description="We do not collect any personal information such as name, email, or phone number."
            status="not-collected"
          />

          <SafetyItem
            icon={<Eye color="#00d4ff" size={24} />}
            title="Location Data"
            description="We do not track or collect your location information."
            status="not-collected"
          />

          <SafetyItem
            icon={<Database color="#00d4ff" size={24} />}
            title="Device Information"
            description="Anonymous device info (model, OS version) may be collected for crash reporting only."
            status="encrypted"
          />

          <Text style={styles.sectionTitle}>Data Sharing</Text>
          <SafetyItem
            icon={<Trash2 color="#00d4ff" size={24} />}
            title="Third-Party Sharing"
            description="We do not sell, share, or transfer your data to any third parties."
            status="shared"
          />

          <Text style={styles.sectionTitle}>Your Rights</Text>
          <View style={styles.rightsBox}>
            <Text style={styles.rightsText}>
              • <Text style={styles.bold}>Access:</Text> All your data is visible in the app{"\n"}
              • <Text style={styles.bold}>Delete:</Text> Uninstall the app to remove all data{"\n"}
              • <Text style={styles.bold}>Control:</Text> No account required to play
            </Text>
          </View>

          <Text style={styles.footerText}>
            For more details, please read our full Privacy Policy.
          </Text>

          <TouchableOpacity onPress={() => router.push("/privacy-policy")}>
            <Text style={styles.linkText}>View Privacy Policy →</Text>
          </TouchableOpacity>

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
  introBox: {
    alignItems: "center",
    paddingVertical: 32,
    paddingHorizontal: 24,
    backgroundColor: "rgba(0, 212, 255, 0.1)",
    borderRadius: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "rgba(0, 212, 255, 0.3)",
  },
  introTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: "#ffffff",
    marginTop: 16,
    marginBottom: 8,
  },
  introText: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.7)",
    textAlign: "center",
    lineHeight: 22,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#00d4ff",
    marginTop: 24,
    marginBottom: 16,
  },
  safetyItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "rgba(0, 212, 255, 0.1)",
    justifyContent: "center",
    alignItems: "center",
  },
  safetyContent: {
    flex: 1,
    marginLeft: 16,
  },
  safetyTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#ffffff",
    marginBottom: 4,
  },
  safetyDescription: {
    fontSize: 13,
    color: "rgba(255, 255, 255, 0.6)",
    lineHeight: 18,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    marginLeft: 8,
  },
  statusText: {
    fontSize: 11,
    fontWeight: "700",
  },
  rightsBox: {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 12,
    padding: 20,
  },
  rightsText: {
    fontSize: 15,
    color: "rgba(255, 255, 255, 0.8)",
    lineHeight: 28,
  },
  bold: {
    fontWeight: "700",
    color: "#ffffff",
  },
  footerText: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.6)",
    textAlign: "center",
    marginTop: 24,
    marginBottom: 8,
  },
  linkText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#00d4ff",
    textAlign: "center",
  },
  bottomPadding: {
    height: 40,
  },
});

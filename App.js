import React, { useRef } from "react";
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import Section from "./src/components/section";
import { profile, skills, projects, contact } from "./src/data";

export default function App() {
  const scrollViewRef = useRef(null);
  const sectionRefs = {
    home: useRef(null),
    skills: useRef(null),
    projects: useRef(null),
    contact: useRef(null)
  };

  const scrollToSection = (section) => {
    sectionRefs[section]?.current?.measureLayout(
      scrollViewRef.current,
      (x, y) => {
        scrollViewRef.current.scrollTo({ y, animated: true });
      }
    );
  };

  return (
    <View style={{ flex: 1 }}>
      {/* Header */}
      <View style={styles.header}>
        {["home", "skills", "projects", "contact"].map((item) => (
          <TouchableOpacity key={item} onPress={() => scrollToSection(item)}>
            <Text style={styles.headerText}>{item.toUpperCase()}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView ref={scrollViewRef}>
        {/* Home Section */}
        <View ref={sectionRefs.home}>
          <Section title="Welcome">
            <Image source={{ uri: profile.avatar }} style={styles.avatar} />
            <Text style={styles.name}>{profile.name}</Text>
            <Text style={styles.bio}>{profile.bio}</Text>
          </Section>
        </View>

        {/* Skills Section */}
        <View ref={sectionRefs.skills}>
          <Section title="Skills">
            {skills.map((skill, index) => (
              <Text key={index} style={styles.itemText}>• {skill}</Text>
            ))}
          </Section>
        </View>

        {/* Projects Section */}
        <View ref={sectionRefs.projects}>
          <Section title="Projects">
            {projects.map((p, i) => (
              <View key={i} style={{ marginBottom: 10 }}>
                <Text style={styles.itemTitle}>{p.name}</Text>
                <Text style={styles.itemText}>{p.description}</Text>
              </View>
            ))}
          </Section>
        </View>

        {/* Contact Section */}
        <View ref={sectionRefs.contact}>
          <Section title="Contact">
            <Text style={styles.itemText}>Email: {contact.email}</Text>
            <Text style={styles.itemText}>Phone: {contact.phone}</Text>
            <Text style={styles.itemText}>Website: {contact.website}</Text>
          </Section>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 12,
    backgroundColor: "#333"
  },
  headerText: {
    color: "#fff",
    fontWeight: "bold"
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignSelf: "center",
    marginBottom: 10
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 5
  },
  bio: {
    textAlign: "center",
    marginBottom: 20
  },
  itemText: {
    fontSize: 14,
    marginBottom: 5
  },
  itemTitle: {
    fontWeight: "bold",
    fontSize: 16
  }
});

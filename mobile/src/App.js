import React from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

const projects = [
  { title: 'Together Culture Application', subtitle: 'Team project · C# · MySQL', body: 'Cultural exchange app developed with a team of five. Included event listings, user profiles, a forum, wireframes, and a relational database.' },
  { title: 'SQL Code Analysis Dashboard', subtitle: 'Prototype · Java · OOP', body: 'Console-based prototype exploring SQL code health and issue resolution through object-oriented design.' },
  { title: 'FitForge', subtitle: 'Mobile app · React Native · Expo', body: 'Fitness app project exploring registration, sign-in, navigation, and user data management.' },
  { title: 'GrafPack', subtitle: 'Desktop app · C# · Windows Forms', body: 'A 2D drawing application exploring graphics programming and desktop interface development.' },
];

function App() {
  return <View style={s.root}><StatusBar style="dark"/><ScrollView contentContainerStyle={s.page}>
    <Text style={s.mark}>MP<Text style={s.orange}>.</Text></Text>
    <Text style={s.eyebrow}>COMPUTER SCIENCE GRADUATE · UK</Text>
    <Text style={s.title}>Building useful software, thoughtfully.</Text>
    <Text style={s.body}>I’m Mitesh Patel, a Computer Science Engineering graduate interested in software quality, application development, and reliable technology.</Text>
    <View style={s.focus}><Text style={s.focuslabel}>CURRENT DIRECTION</Text><Text style={s.focustitle}>Software quality & automation</Text><Text style={s.focusbody}>Growing practical testing and automation skills through hands-on projects.</Text></View>
    <Text style={s.heading}>Selected projects</Text>
    {projects.map(p=><View key={p.title} style={s.card}><Text style={s.projecttitle}>{p.title}</Text><Text style={s.subtitle}>{p.subtitle}</Text><Text style={s.cardbody}>{p.body}</Text></View>)}
    <Text style={s.heading}>Skills</Text><View style={s.card}><Text style={s.cardbody}>Python · Java · C# · SQL · MySQL · React Native · Expo · Software Engineering · Database Design</Text></View>
    <Text style={s.heading}>About</Text><Text style={s.body}>I studied Computer Science Engineering at Anglia Ruskin University. My project experience spans a team application, relational database design, and a Java prototype. I also bring communication and teamwork experience from UK hospitality.</Text>
    <View style={s.contact}><Text style={s.contacttitle}>Let’s connect</Text><Text style={s.contactbody}>Open to technology opportunities and conversations about my work.</Text>
      <Pressable accessibilityRole="link" onPress={()=>Linking.openURL('mailto:patelmitesh1288@gmail.com')}><Text style={s.link}>patelmitesh1288@gmail.com</Text></Pressable>
      <Pressable accessibilityRole="link" onPress={()=>Linking.openURL('tel:+447440187406')}><Text style={s.link}>+44 7440 187406</Text></Pressable>
      <Pressable accessibilityRole="link" onPress={()=>Linking.openURL('https://github.com/mitesh2512')}><Text style={s.link}>GitHub ↗</Text></Pressable>
      <Pressable accessibilityRole="link" onPress={()=>Linking.openURL('https://linkedin.com/in/miteshpatel2512')}><Text style={s.link}>LinkedIn ↗</Text></Pressable>
    </View><Text style={s.foot}>© {new Date().getFullYear()} Mitesh Patel</Text>
  </ScrollView></View>;
}

const s = StyleSheet.create({root:{flex:1,backgroundColor:'#f4f5ef'},page:{paddingHorizontal:22,paddingTop:24,paddingBottom:40,maxWidth:700,width:'100%',alignSelf:'center'},mark:{fontSize:25,fontWeight:'900',letterSpacing:-2,color:'#17231f',marginBottom:38},orange:{color:'#ef9d59'},eyebrow:{fontSize:11,fontWeight:'800',letterSpacing:1.5,color:'#176b52'},title:{fontSize:42,lineHeight:46,fontWeight:'800',letterSpacing:-2.5,color:'#17231f',marginTop:12},body:{fontSize:16,lineHeight:25,color:'#617069',marginTop:14},focus:{backgroundColor:'#176b52',borderRadius:22,padding:22,marginTop:27},focuslabel:{fontSize:11,letterSpacing:1.3,fontWeight:'800',color:'#d7eee3'},focustitle:{fontSize:23,fontWeight:'800',letterSpacing:-.8,color:'#fff',marginTop:13},focusbody:{fontSize:14,lineHeight:21,color:'#d7eee3',marginTop:7},heading:{fontSize:27,fontWeight:'800',letterSpacing:-1.2,color:'#17231f',marginTop:38,marginBottom:14},card:{backgroundColor:'#fff',borderWidth:1,borderColor:'#dce3dc',borderRadius:17,padding:18,marginBottom:12},projecttitle:{fontSize:19,fontWeight:'800',letterSpacing:-.5,color:'#17231f'},subtitle:{fontSize:12,fontWeight:'800',color:'#176b52',marginTop:5},cardbody:{fontSize:14,lineHeight:21,color:'#617069',marginTop:9},contact:{backgroundColor:'#176b52',borderRadius:22,padding:22,marginTop:38},contacttitle:{fontSize:28,fontWeight:'800',letterSpacing:-1,color:'#fff'},contactbody:{fontSize:14,lineHeight:21,color:'#d7eee3',marginVertical:9},link:{fontSize:14,fontWeight:'700',color:'#fff',paddingVertical:7},foot:{fontSize:12,color:'#617069',textAlign:'center',marginTop:24}});

export default App;

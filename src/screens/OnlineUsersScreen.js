import React, { useState, useEffect } from 'react';
import { View, Text, FlatList } from 'react-native';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../config/firebase';

export default function OnlineUsersScreen() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, 'users'),
      (snapshot) => {
        const userList = snapshot.docs.map(d => ({
          id: d.id,
          ...d.data()
        }));
        setUsers(userList);
      }
    );
    return () => unsubscribe();
  }, []);

  const renderItem = ({ item }) => (
    <View style={{
      flexDirection: 'row',
      alignItems: 'center',
      padding: 16,
      borderBottomWidth: 1,
      borderBottomColor: '#eee',
    }}>
      <View style={{
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: item.isOnline ? 'green' : 'gray',
        marginRight: 12,
      }}/>
      <Text style={{ fontSize: 16 }}>{item.email}</Text>
      <Text style={{
        marginLeft: 'auto',
        fontSize: 12,
        color: item.isOnline ? 'green' : 'gray'
      }}>
        {item.isOnline ? 'Online' : 'Offline'}
      </Text>
    </View>
  );

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={users}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        ListHeaderComponent={
          <Text style={{
            padding: 16,
            fontSize: 18,
            fontWeight: 'bold',
            borderBottomWidth: 1,
            borderBottomColor: '#eee'
          }}>
            Daftar User ({users.filter(u => u.isOnline).length} online)
          </Text>
        }
      />
    </View>
  );
}
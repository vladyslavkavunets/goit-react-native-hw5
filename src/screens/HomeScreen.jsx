import React, { useState, useEffect } from 'react';
import { FlatList, StyleSheet, View, TouchableOpacity, ActivityIndicator, Text } from 'react-native';
import { COLORS } from '../constants/theme';
import { SCREENS } from '../constants/screens';
import { Header } from '../components/Header';
import { SearchBar } from '../components/SearchBar';
import { CategoryList } from '../components/CategoryList';
import { CourseCard } from '../components/CourseCard';
import { fetchCourses } from '../api/api';

export const HomeScreen = ({ navigation }) => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchCourses();
      setCourses(data);
    } catch (err) {
      setError('Не вдалося завантажити дані. Перевірте підключення до інтернету.');
    } finally {
      setLoading(false);
    }
  };

  const renderHeader = () => (
    <>
      <Header userName="Влад Кавунець" />
      <SearchBar placeholder="Яку навичку опануємо сьогодні?" />
      <CategoryList />
      <View style={{ height: 10 }} /> 
    </>
  );

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Завантаження курсів...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={loadData}>
          <Text style={styles.retryText}>Спробувати ще раз</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={courses}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <View style={styles.cardWrapper}>
            <TouchableOpacity 
              activeOpacity={0.9}
              onPress={() => navigation.navigate(SCREENS.DETAILS, { course: item })}
            >
              <CourseCard {...item} />
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: COLORS.background 
  },
  centerContainer: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: COLORS.background,
    padding: 20
  },
  listContainer: { 
    paddingBottom: 20 
  },
  cardWrapper: { 
    paddingHorizontal: 16, 
    marginBottom: 16 
  },
  loadingText: { 
    marginTop: 10, 
    color: COLORS.textSecondary, 
    fontSize: 16 
  },
  errorText: { 
    color: 'red', 
    fontSize: 16, 
    textAlign: 'center', 
    marginBottom: 20 
  },
  retryButton: { 
    backgroundColor: COLORS.primary, 
    paddingHorizontal: 20, 
    paddingVertical: 10, 
    borderRadius: 8 
  },
  retryText: { 
    color: '#fff', 
    fontWeight: 'bold' 
  }
});
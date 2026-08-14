import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function LikedJobsList({
  likedJobs,
  onRemoveJob,
  onViewDetails,
  onGoToSwipe
}) {
  const [sortBy, setSortBy] = useState('none'); // 'none' | 'empresa' | 'cargo'

  // Utilizando sort() do JavaScript para ordenar a lista
  const getSortedJobs = () => {
    if (sortBy === 'empresa') {
      return [...likedJobs].sort((a, b) => a.empresa.localeCompare(b.empresa));
    }
    if (sortBy === 'cargo') {
      return [...likedJobs].sort((a, b) => a.cargo.localeCompare(b.cargo));
    }
    return likedJobs;
  };

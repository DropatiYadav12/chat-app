import { StyleSheet, Text, View, ScrollView, Dimensions } from 'react-native';
import React, { useState, useEffect } from 'react';
import Skeleton from "react-native-reanimated-skeleton";
import FastImage from "@d11/react-native-fast-image";
const { width } = Dimensions.get('window');

const ProductSkeletonScreen = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const skeletonLayout = [
    { key: 'productImage', width: width - 32, height: 300, marginBottom: 16, borderRadius: 8 },
    { key: 'title', width: '80%', height: 24, marginBottom: 12, borderRadius: 4 },
    { key: 'price', width: '40%', height: 20, marginBottom: 16, borderRadius: 4 },
    { key: 'rating', width: '60%', height: 16, marginBottom: 12, borderRadius: 4 },
    { key: 'desc1', width: '100%', height: 14, marginBottom: 8, borderRadius: 4 },
    { key: 'desc2', width: '95%', height: 14, marginBottom: 8, borderRadius: 4 },
    { key: 'desc3', width: '70%', height: 14, marginBottom: 20, borderRadius: 4 },
    { key: 'button', width: '100%', height: 48, marginTop: 8, borderRadius: 8 },
  ];

  const productData = {
    image: '🎧',
    title: 'Premium Wireless Headphones',
    price: '$129.99',
    rating: '4.5/5 (2,340 reviews)',
    description:
      'High-quality wireless headphones with noise cancellation, 30-hour battery life...',
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Skeleton
        isLoading={isLoading}
        layout={skeletonLayout}
        containerStyle={styles.skeletonContainer}
        boneColor="#e0e0e0"
        highlightColor="#f5f5f5"
        duration={1200}
      >
        <View style={styles.productContainer}>
          <View style={styles.imageContainer}>
            <FastImage
              style={{ width: 200, height: 200 }}
              source={{
                uri:"https://images.unsplash.com/photo-1764351451091-f373a4a21119?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzNXx8fGVufDB8fHx8fA%3D%3D",
                headers: { Authorization: "someAuthToken" },
                priority: FastImage.priority.normal,
              }}
              resizeMode={FastImage.resizeMode.contain}
            />
          
          </View>

          <Text style={styles.title}>{productData.title}</Text>
          <Text style={styles.price}>{productData.price}</Text>
          <Text style={styles.rating}>⭐ {productData.rating}</Text>
          <Text style={styles.description}>{productData.description}</Text>

          <View style={styles.button}>
            <Text style={styles.buttonText}>Add to Cart</Text>
          </View>
        </View>
      </Skeleton>

 
    </ScrollView>
  );
};

export default ProductSkeletonScreen;


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  skeletonContainer: {
    paddingHorizontal: 0,
  },
  productContainer: {
    marginBottom: 20,
  },
  imageContainer: {
    width: '100%',
    height: 300,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  productImage: {
    fontSize: 80,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 12,
    color: '#333',
  },
  price: {
    fontSize: 18,
    fontWeight: '600',
    color: '#e74c3c',
    marginBottom: 8,
  },
  rating: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
    color: '#555',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#3498db',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  loadingText: {
    textAlign: 'center',
    color: '#999',
    marginTop: 20,
    fontSize: 12,
  },
})
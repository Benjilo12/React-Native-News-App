import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useEffect, useState } from "react";
import Header from "@/components/Header";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Color } from "@/constants/theme";
import { NewsData } from "@/type";
import { NEWS_API_KEY } from "@/config";

const News = () => {
  const { item } = useLocalSearchParams();

  const newsItem = item ? JSON.parse(item as string) : null;

  const router = useRouter();
  const [trendingNews, setTrendingNews] = useState<NewsData[]>([]);

  // ✅ FETCH TRENDING NEWS
  useEffect(() => {
    const fetchTrendingNews = async () => {
      try {
        const response = await fetch(
          `https://newsapi.org/v2/top-headlines?category=politics&apiKey=${NEWS_API_KEY}&pageSize=10`,
        );

        const data = await response.json();

        if (data?.status === "ok") {
          setTrendingNews(data.articles);
        }
      } catch (error) {
        console.log("Error fetching trending news", error);
      }
    };

    fetchTrendingNews(); // ✅ correctly called
  }, []);

  // ✅ RENDER TRENDING CARD
  const renderTrendingNewsCard = ({ item }: { item: NewsData }) => (
    <TouchableOpacity
      style={styles.trendingCard}
      onPress={() =>
        router.push({
          pathname: "/news",
          params: { item: JSON.stringify(item) },
        })
      }
    >
      {item?.urlToImage && (
        <Image
          source={{ uri: item.urlToImage }}
          style={styles.trendingImage}
          resizeMode="cover"
        />
      )}
      <Text numberOfLines={2} style={styles.trendingTitle}>
        {item.title}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Header icon={true} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* MAIN NEWS */}
        {newsItem?.urlToImage && (
          <Image
            source={{ uri: newsItem.urlToImage }}
            style={styles.image}
            resizeMode="cover"
          />
        )}
        <View style={styles.contentContainer}>
          <Text style={styles.title}>{newsItem?.title}</Text>

          <Text style={styles.author}>
            By {newsItem?.author || "Unknown Author"}
          </Text>

          <Text style={styles.publishedAt}>
            Published at:{" "}
            {newsItem?.publishedAt
              ? new Date(newsItem.publishedAt).toDateString()
              : ""}
          </Text>

          <Text style={styles.description}>{newsItem?.description}</Text>

          <Text style={styles.content}>{newsItem?.content}</Text>

          {/* TRENDING */}
          <Text style={styles.recommendationTitle}>Trending News</Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.trendingList}
          >
            {trendingNews.map((item, index) => (
              <TouchableOpacity
                key={index.toString()}
                style={styles.trendingCard}
                onPress={() =>
                  router.push({
                    pathname: "/news",
                    params: { item: JSON.stringify(item) },
                  })
                }
              >
                {item?.urlToImage && (
                  <Image
                    source={{ uri: item.urlToImage }}
                    style={styles.trendingImage}
                    resizeMode="cover"
                  />
                )}
                <Text numberOfLines={2} style={styles.trendingTitle}>
                  {item.title}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </View>
  );
};

export default News;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.white,
  },
  contentContainer: {
    paddingHorizontal: 10,
  },
  image: {
    width: "100%",
    height: 250,
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
  },
  author: {
    fontSize: 16,
    color: Color.gray,
    marginBottom: 8,
  },
  publishedAt: {
    fontSize: 12,
    color: Color.darkGray,
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
  },
  content: {
    fontSize: 14,
    color: Color.gray,
  },
  recommendationTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginVertical: 16,
  },
  trendingList: {
    paddingVertical: 8,
    paddingBottom: 30,
  },
  trendingCard: {
    marginRight: 16,
    width: 150,
    borderWidth: 1,
    borderColor: Color.lighBlack,
    borderRadius: 8,
    overflow: "hidden",
  },
  trendingImage: {
    width: "100%",
    height: 110,
    borderRadius: 8,
  },
  trendingTitle: {
    fontSize: 12,
    padding: 6,
  },
});

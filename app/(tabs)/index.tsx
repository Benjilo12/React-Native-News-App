import Header from "@/components/Header";
import Loader from "@/components/Loader";
import { NEWS_API_KEY } from "@/config";
import { Color, Tabs } from "@/constants/theme";
import { NewsData } from "@/type";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Image } from "react-native";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";

type Tab = (typeof Tabs)[number];

const CATEGORY_MAP: Record<Tab, string> = {
  "Top Stories": "general",
  Business: "business",
  Politics: "politics",
  Science: "science",
  Technology: "technology",
};

export default function HomeScreen() {
  const [loading, setLoading] = useState(false);
  const [news, setNews] = useState<NewsData[]>([]);
  const [selectedTab, setSelectedTab] = useState<Tab>(Tabs[0]);
  const [page, setPage] = useState(1);
  const [perPage] = useState(10);

  const router = useRouter();

  useEffect(() => {
    setPage(1);
    getData(1);
  }, [selectedTab]);

  const getData = async (page: number) => {
    try {
      setLoading(true);
      const category = CATEGORY_MAP[selectedTab];
      const response = await fetch(
        `https://newsapi.org/v2/top-headlines?category=${category}&apiKey=${NEWS_API_KEY}&page=${page}&pageSize=${perPage}`,
        {
          headers: {
            "Content-Type": "application/json",
          },
          method: "GET",
        },
      );
      const data = await response.json();
      if (data?.status === "ok") {
        setNews((prevNews) =>
          page === 1 ? data?.articles : [...prevNews, ...data?.articles],
        );
      }
    } catch (error) {
      console.log("Error fetching news:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLoadMore = () => {
    setPage((prevPage) => prevPage + 1);
  };

  useEffect(() => {
    if (page > 1) {
      getData(page);
    }
  }, [page]);

  const renderTabItem = ({ item }: { item: string }) => (
    <TouchableOpacity
      style={[styles.tab, item === selectedTab && styles.tabActive]}
      onPress={() => setSelectedTab(item as Tab)}
      activeOpacity={0.85}
    >
      <Text
        style={[styles.tabText, item === selectedTab && styles.tabTextActive]}
      >
        {item}
      </Text>
    </TouchableOpacity>
  );

  const renderNewsCard = ({ item }: { item: NewsData }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        router.push({
          pathname: "/news",
          params: { item: JSON.stringify(item) },
        })
      }
    >
      {item?.urlToImage && (
        <Image
          source={{ uri: item?.urlToImage }}
          style={styles.image}
          resizeMode="cover"
        />
      )}
      <View style={styles.cardContent}>
        <Text style={styles.title}>{item?.title}</Text>
        <Text style={styles.description}>{item.description}</Text>
        <Text style={styles.publishedAt}>
          Published at: {new Date(item.publishedAt).toLocaleString()}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Header />
      <View style={styles.tabWrapper}>
        <FlatList
          data={Tabs}
          keyExtractor={(item) => item}
          renderItem={renderTabItem}
          horizontal
          contentContainerStyle={styles.tabContainer}
          showsHorizontalScrollIndicator={false}
        />
      </View>
      {loading && page === 1 ? (
        <Loader />
      ) : (
        <FlatList
          data={news}
          keyExtractor={(item, index) => index.toString()}
          renderItem={renderNewsCard}
          onEndReachedThreshold={0.5}
          contentContainerStyle={styles.list}
          onEndReached={handleLoadMore}
          ListFooterComponent={
            <ActivityIndicator
              size="large"
              color={Color.gray}
              style={styles.indicatorStyle}
            />
          }
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Color.white,
    flex: 1,
  },
  list: {
    paddingHorizontal: 10,
    paddingBottom: 120,
  },
  tabWrapper: {
    marginVertical: 10,
  },
  tabContainer: {
    paddingHorizontal: 16,
    paddingVertical: 2,
  },
  tabText: {
    color: Color.gray,
    fontSize: 14,
    fontWeight: "600",
  },
  tab: {
    marginRight: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#F9FAFB",
  },
  tabActive: {
    backgroundColor: "#DBEAFE",
    borderColor: Color.blue,
  },
  tabTextActive: {
    color: Color.blue,
    fontWeight: "700",
  },
  indicatorStyle: {
    marginVertical: 5,
  },
  card: {
    borderRadius: 8,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: Color.lighBlack,
    marginBottom: 15,
  },
  image: {
    width: "100%",
    height: 200,
  },
  cardContent: {
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: Color.gray,
    marginBottom: 8,
  },
  publishedAt: {
    fontSize: 12,
    color: Color.lightGray,
  },
});

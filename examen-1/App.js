import { StyleSheet, Text, View, Image, ScrollView, TouchableOpacity, ImageBackground } from 'react-native';
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons"

const App = () => {

  const [numberLikes, setNumberLikes] = useState(504);
  const [likeColor, setLikeColor] = useState("gray");
  const [bookmarkName, setBookmarkName] = useState("bookmark-outline");
  const [story, setStory] = useState(false);
  const [visualizaciones, setVisualizaciones] = useState(280);
  const [visto, setVisto] = useState(false);

  const handleLikes = () => {
    if (likeColor == "red") {
      setNumberLikes(numberLikes - 1);
      setLikeColor("gray");
    } else {
      setNumberLikes(numberLikes + 1);
      setLikeColor("red");
    }
  }

  const handleStory = () => {
    setStory(!story);
    if (visto == false) {
      setVisto(true);
    }
  }

  const handleVisualizaciones = () => {
    setVisualizaciones(visualizaciones + 1);
  }

  const handleBook = () => {
    if (bookmarkName == "bookmark-outline") {
      setBookmarkName("bookmark");
    } else {
      setBookmarkName("bookmark-outline");
    }
  }

  return (
    <View style={styles.univ}>
      {!story && (
        <View style={styles.container}>
          <View style={styles.headerCont}>
            <View style={styles.userStory}>
              <View style={styles.innerImg}>
                <Image style={styles.userStoryImg} source={require('./assets/img/user2.png')}></Image>
              </View>
            </View>
            <TouchableOpacity style={[styles.userStory, { backgroundColor: visto ? "gray" : "#cd00a0ff" }]} onPress={handleStory} onPressIn={handleVisualizaciones}>
              <View style={styles.innerImg}>
                <Image style={styles.userStoryImg} source={require('./assets/img/user3.png')}></Image>
              </View>
            </TouchableOpacity>
            <View style={styles.userStory}>
              <View style={styles.innerImg}>
                <Image style={styles.userStoryImg} source={require('./assets/img/user1.png')}></Image>
              </View>
            </View>
            <View style={styles.userStory}>
              <View style={styles.innerImg}>
                <Image style={styles.userStoryImg} source={require('./assets/img/user1.png')}></Image>
              </View>
            </View>
          </View>
          <View style={styles.usernameCont}>
            <View style={styles.userCont}>
              <Image style={styles.user} source={require('./assets/img/user2.png')}></Image>
            </View>
            <Text style={styles.username}>Username</Text>
            <Text style={styles.seeMore}>...</Text>
          </View>
          <View style={styles.imgCont}>
            <Image style={styles.content} source={require('./assets/img/content.png')}></Image>
          </View>
          <View style={styles.interactFull}>
            <View style={styles.interactCont}>
              <TouchableOpacity onPress={handleLikes}>
                <Ionicons name="heart" size={30} color={likeColor}></Ionicons>
                <Text marginLeft={5} fontWeight="bold">{numberLikes}</Text>
              </TouchableOpacity>
              <Ionicons name="chatbubble-outline" size={30} color="gray"></Ionicons>
              <Ionicons name="paper-plane" size={30} color="gray"></Ionicons>
            </View>
            <TouchableOpacity onPress={handleBook}>
              <Ionicons name={bookmarkName} size={30} color="gray" marginBottom={15} ></Ionicons>
            </TouchableOpacity>
          </View>
          <View style={styles.textCont}>
            <Text>17,280 views</Text>
            <View style={styles.caption}><Text>Username instagram template</Text><Text style={styles.hashtag}>#template</Text></View>
            <Text style={styles.light}>View all 370 comments</Text>
            <Text style={styles.light}>4 days ago</Text>
          </View>
          <View style={styles.footerDiv}>
          </View>
          <View style={styles.footerCont}>
            <Ionicons name="home" size={30} color="gray"></Ionicons>
            <Ionicons name="search" size={30} color="gray"></Ionicons>
            <Ionicons name="add" size={30} color="gray"></Ionicons>
            <Ionicons name="heart" size={30} color="gray"></Ionicons>
            <Ionicons name="person" size={30} color="gray"></Ionicons>
          </View>
        </View>)
      }
      {(story && (
        <ImageBackground source={require('./assets/img/sanmike.png')} style={styles.container}>
          <View style={styles.story}>
            <View style={styles.storyHeader}>
              <View style={styles.storyUser}>
                <View style={styles.storyUserImg}>
                  <Image style={styles.userImg} source={require('./assets/img/user3.png')}></Image>
                </View>
                <Text style={styles.username}>Username</Text>
              </View>
              <TouchableOpacity style={styles.leaveStory} onPress={handleStory}>
                <Text style={styles.leaveText}>X</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.storyCaption}>San Miguel de Allende, mi Pueblo Mágico</Text>
            <Text style={styles.visualizaciones}>{visualizaciones} views</Text>
          </View>
        </ImageBackground>
      ))}
    </View>
  );
}

export default App;

const styles = StyleSheet.create({
  univ: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: "flex-start",
  },
  story: {
    width: "100%",
    height: "100%",
    justifyContent: "space-between",
    display: "flex",
    paddingLeft: 20,
    alignItems: "centlefter",
  },
  leaveStory: {
    padding: 5,
    borderRadius: 5,
    marginLeft: 10,
  },
  storyHeader: {
    flexDirection: "row",
    width: "100%",
    height: "20%",
    alignItems: "center",
    justifyContent: "space-between",
    paddingRight: 20,
  },
  storyUser: {
    flexDirection: "row",
    width: "40%",
    height: "100%",
    alignItems: "center",
    marginLeft: 20
  },
  storyUserImg: {
    width: "70%",
    height: "30%",
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  leaveText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "black"
  },
  visualizaciones: {
    fontSize: 20,
    fontWeight: "bold",
    color: "black",
    marginBottom: 60,
  },
  headerCont: {
    width: "100%",
    height: "15%",
    justifyContent: "left",
    alignItems: "center",
    marginTop: 10,
    display: "flex",
    flexDirection: "row",
    paddingLeft: 20
  },
  userStory: {
    height: "60%",
    width: "20%",
    borderRadius: 40,
    marginRight: 20,
    backgroundColor: "gray",
    justifyContent: "center",
    alignItems: "center",
  },
  userImg: {
    width: "50%",
    height: "100%",
    borderRadius: 40,
  },
  userStoryImg: {
    width: "100%",
    height: "100%",
    borderRadius: 40,
  },
  innerImg: {
    width: "85%",
    height: "85%",
    backgroundColor: "white",
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  header: {
    width: "60%",
  },
  usernameCont: {
    flexDirection: "row",
    width: "100%",
    height: "8%",
    alignItems: "center"
  },
  userCont: {
    width: "12%",
    height: "auto",
    marginLeft: 20
  },
  user: {
    height: "70%",
    width: "auto",
    borderRadius: 40,
  },
  username: {
    fontSize: 20,
    marginLeft: 10,
    color: "#0000008a"
  },
  storyCaption: {
    fontSize: 20,
    marginLeft: 10,
    color: "#000000",
    fontWeight: "bold"
  },
  seeMore: {
    fontSize: 40,
    marginLeft: 90,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#0000008a"
  },
  imgCont: {
    height: "40%",
    width: "100%",
    justifyContent: "center",
    alignItems: "center"
  },
  content: {
    height: "95%",
    width: "95%"
  },
  interactCont: {
    justifyContent: "left",
    alignItems: "left",
    flex: 1,
    flexDirection: "row",
    gap: 10,
    marginLeft: 10
  },
  interact: {
    width: "90%",
  },
  textCont: {
    height: "15%",
    width: "100%",
    paddingLeft: 20,
  },
  footerCont: {
    height: "10%",
    width: "90%",
    justifyContent: "space-between",
    marginTop: 7,
    flexDirection: "row",
    paddingLeft: 10,
    paddingRight: 10
  },
  footer: {
    width: "100%",
    height: "50%"
  },
  light: {
    color: "#00000054",
    fontSize: 14
  },
  hashtag: {
    color: "#4babff",
    marginLeft: 6,
  },
  caption: {
    flex: 1,
    flexDirection: "row",
  },
  footerDiv: {
    backgroundColor: "#656565",
    height: ".2%",
    width: "100%",
    marginTop: 15,
    marginBottom: 4
  },
  interactFull: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 15
  }
});

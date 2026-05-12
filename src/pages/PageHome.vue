<template>
  <q-page class="relative-position">
    <q-scroll-area class="absolute full-width full-height">
        <div class="q-py-lg q-px-md row items-end q-col-gutter-md">
          <div class="col">
            <q-input class="new-tweet" bottom-slots v-model="newTweetContent" placeholder="Whats Happening" counter maxlength="280" autogrow >
              <template v-slot:before>
                <q-avatar size="xl">
                  <img src="https://cdn.quasar.dev/img/avatar5.jpg">
                </q-avatar>
              </template>
            </q-input>
          </div>
          <div class="col col-shrink">
            <q-btn v-on:click="addNewTweet" :disabled="!newTweetContent" unelevated rounded color="primary" label="Tweet" class="q-mb-lg" no-caps  />
          </div>
        </div>
        <q-separator class="divider" size="10px" color="grey-2" />

        <q-list separator>
          <transition-group
            appear
            enter-active-class="animated fadeIn slow"
            leave-active-class="animated fadeOut slow"
          >
            <q-item
            v-for="tweet in tweets"
            :key="tweet.id"
            class="q-py-md"
            >
              <q-item-section avatar top>
                <q-avatar>
                  <img src="https://cdn.quasar.dev/img/avatar2.jpg">
                </q-avatar>
              </q-item-section>

              <q-item-section>
                <q-item-label class="text-subtitle1">
                  <strong>Runway 36</strong>
                  <span class="text-grey-7">@Time_to_fly_high</span>
                </q-item-label>
                <q-item-label class="tweet-content text-body1">
                {{ tweet.content }}
                </q-item-label>
                <div class="row justify-between q-mt-sm tweet-icons">
                  <q-btn color="grey" size="sm" icon="far fa-comment" flat round />
                  <q-btn color="grey" size="sm" icon="fas fa-retweet" flat round />
                  <q-btn 
                    v-on:click="toggledLiked(tweet)"
                    :color="tweet.liked ? 'pink' : 'grey'" 
                    size="sm" 
                    :icon="tweet.liked ? 'fas fa-heart' : 'far fa-heart'" 
                    flat 
                    round 
                  />
                  <q-btn v-on:click="deletetweet(tweet)" color="grey" size="sm" icon="fas fa-trash" flat round />
                </div>
              </q-item-section>

              <q-item-section side top>
                <!-- {{ tweet.date|relativeDate }} -->
                {{ tweet.date}}
              </q-item-section>
            </q-item>
          </transition-group>
        </q-list>
    </q-scroll-area>
  </q-page>
</template>

<script>
import { formatDistance } from 'date-fns'
import { defineComponent } from 'vue'
import db from 'src/boot/firebase'


export default defineComponent({
  name: 'PageHome',
  data(){
    return{
      newTweetContent : '',
      tweets: [
        {
          content: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam, perspiciatis illo beatae eaque nihil excepturi asperiores recusandae optio! Neque laboriosam quidem nulla exercitationem optio repellat at cumque ea minus laborum!',
          date: 1611653238221
        },
        {
          content:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam, perspiciatis illo beatae eaque nihil excepturi asperiores recusandae optio! Neque laboriosam quidem nulla exercitationem optio repellat at cumque ea minus laborum!',
          date: 1611653252444
        }
      ],
    }
  },
  methods:{
    addNewTweet(){
      let newTweet = {
        content : this.newTweetContent,
        date:Date.now(),
        liked: false
      }
      //this.tweets.unshift(newTweet)
      db.collection("tweets").add(newTweet).then(() => {
          console.log("Document successfully written!");
      }).catch((error) => {
          console.error("Error writing document: ", error);
      });
      this.newTweetContent = ''
    },
    deletetweet(tweet){
      //debugger
      //console.log('Hello: ' , tweet)
      //  let dateToDeleteTweet = tweet.date
      // let index = this.tweets.findIndex(tweet => tweet.date === dateToDeleteTweet)
      // this.tweets.splice(index,1)
      db.collection('tweets').doc(tweet.id).delete().then(function() {
          console.log("Document successfully deleted!");
        }).catch((error) => {
            console.error("Error removing document: ", error);
        });
    },
    toggledLiked(tweet){
     db.collection('tweets').doc(tweet.id).update({
                liked: !tweet.liked
            }).then(() => {
                console.log("Document successfully updated!");
            }).catch((error) => {
                console.error("Error updating document: ", error);
            });
    }
  },
  filters:{
    // relativeDate(value){
    //   return formatDistance(value, new Date())
    // }
  },
  mounted(){
    db.collection("tweets").orderBy('date').onSnapshot((snapshot) => {
        snapshot.docChanges().forEach((change) => {
          let tweetChange = change.doc.data()
          tweetChange.id = change.doc.id
            if (change.type === "added") {
                console.log("New tweet: ", tweetChange);
                this.tweets.unshift(tweetChange)
            }
            if (change.type === "modified") {
                console.log("Modified tweet: ", tweetChange);
                let index = this.tweets.findIndex(tweet => tweet.id === tweetChange.id)
                Object.assign(this.tweets[index],tweetChange)

            }
            if (change.type === "removed") {
                console.log("Removed tweet: ", tweetChange);
                let index = this.tweets.findIndex(tweet => tweet.id === tweetChange.id)
                this.tweets.splice(index,1)
            }
        });
    });
  }

})
</script>

<style lang="sass">
.new-tweet
  textarea
    font-size: 19px
    line-height: 1.4 !important

.divider
  border-top: 1px solid
  border-bottom:1px solid
  border-color: $grey-4

.tweet-content
  white-space: pre-line

.tweet-icons
  margin-left: -5px
</style>

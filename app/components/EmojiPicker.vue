<script setup lang="ts">
const props = defineProps<{
  modelValue: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const open = ref(false)
const search = ref('')
const activeCategory = ref('smileys')

const categories = [
  { key: 'smileys', icon: '😀', label: 'Yüzler' },
  { key: 'objects', icon: '📦', label: 'Nesneler' },
  { key: 'symbols', icon: '⚡', label: 'Semboller' },
  { key: 'travel', icon: '🚗', label: 'Araçlar' },
  { key: 'animals', icon: '🐱', label: 'Hayvanlar' },
  { key: 'food', icon: '🍕', label: 'Yiyecek' },
]

const emojiData: Record<string, string[]> = {
  smileys: ['😀','😁','😂','🤣','😃','😄','😅','😆','😇','😉','😊','🙂','🙃','😋','😌','😍','🥰','😘','😗','😙','😚','🤗','🤩','🤔','🤨','😐','😑','😶','🙄','😏','😮','🤐','😯','😪','🤤','😴','🥱','😜','🤪','😝','🤑','🤭','🧐','🤓','😎','🥳','😟','🙁','😮','😲','🥺','😢','😭','😤','😠','🤯','😱','😨','😰','😥','😓','🫡','🫠','💪','👋','👍','👎','👌','🤝','🙌','👏','✌️','🤞','🫶'],
  objects: ['📦','📁','📂','📄','📊','📈','📉','🔧','🔨','🛠️','⚙️','🔩','🔑','🗝️','🔐','🔒','🔓','💡','🔦','📱','💻','🖥️','⌨️','🖨️','📸','📷','🎥','📞','☎️','📟','📩','📧','📨','📬','📮','🏷️','📌','📍','✂️','📐','📏','📝','✏️','🖊️','📎','💼','📋','🗂️','🗃️','🗄️','💰','💳','🛒','🎁','🏆','🎯','🧩','🪪','📑','🧾'],
  symbols: ['⚡','✨','🔥','💧','🌟','⭐','🌈','❤️','🧡','💛','💚','💙','💜','🖤','🤍','💔','❣️','💕','💞','💓','💗','💖','💘','💝','✅','❌','⚠️','🚫','♻️','💯','🔴','🟠','🟡','🟢','🔵','🟣','⚪','⚫','🔶','🔷','🔺','🔻','➡️','⬅️','⬆️','⬇️','↗️','↘️','↙️','↖️','🔃','🔄','🔙','🔚','🔛','🔜','🔝','♾️','〽️','🔰','⚜️','℗','©️','®️','™️'],
  travel: ['🚗','🚕','🚙','🚌','🚎','🏎️','🚓','🚑','🚒','🚐','🛻','🚚','🚛','🚜','🏍️','🛵','🚲','🛴','🚁','✈️','🛩️','🚀','🛸','🚢','⛴️','🛥️','🚤','⛵','🗺️','🧭','🏔️','⛰️','🌋','🏕️','🏖️','🏜️','🏝️','🏞️','🏗️','🏠','🏢','🏣','🏥','🏦','🏨','🏩','🏪','🏫','🏬','🏭','🏰','🗼','🗽','⛪','🕌','🕍','⛩️','🌐','🗾'],
  animals: ['🐱','🐶','🐭','🐹','🐰','🦊','🐻','🐼','🐨','🐯','🦁','🐮','🐷','🐸','🐵','🐔','🐧','🐦','🐤','🦆','🦅','🦉','🦇','🐺','🐗','🐴','🦄','🐝','🪱','🐛','🦋','🐌','🐞','🐜','🪰','🍀','🌸','🌺','🌻','🌷','🌹','🥀','🌾','🌿','☘️','🍁','🍂','🍃','🌲','🌳','🌴','🪴','🌵','🌊','🌍','🌎','🌏','☀️','🌤️','⛅'],
  food: ['🍕','🍔','🍟','🌭','🍿','🧂','🥓','🥚','🍳','🥞','🧇','🥐','🍞','🥖','🧀','🥩','🍖','🍗','🦴','🌮','🌯','🫔','🥙','🧆','🥗','🥘','🍝','🍜','🍲','🍛','🍣','🍱','🍤','🍙','🍚','🍘','🥟','🍢','🍡','🍧','🍨','🍦','🥧','🧁','🍰','🎂','🍮','🍭','🍬','🍫','🍩','🍪','☕','🍵','🧃','🥤','🍶','🍺','🥂','🥛'],
}

const filteredEmojis = computed(() => {
  const q = search.value.toLowerCase()
  if (!q) return emojiData[activeCategory.value] || []
  const all = Object.values(emojiData).flat()
  return all
})

const select = (emoji: string) => {
  emit('update:modelValue', emoji)
  open.value = false
  search.value = ''
}

const close = () => { open.value = false; search.value = '' }
</script>

<template>
  <div class="emoji-picker-wrap" v-click-outside="close">
    <button type="button" class="emoji-picker-trigger" @click="open = !open">
      {{ modelValue || '😀' }}
    </button>

    <div v-if="open" class="emoji-picker-dropdown">
      <div class="emoji-picker-search">
        <input v-model="search" placeholder="Emoji ara..." autofocus />
      </div>
      <div class="emoji-picker-tabs">
        <button
          v-for="cat in categories"
          :key="cat.key"
          type="button"
          class="emoji-picker-tab"
          :class="{ active: activeCategory === cat.key }"
          @click="activeCategory = cat.key"
          :title="cat.label"
        >{{ cat.icon }}</button>
      </div>
      <div class="emoji-picker-grid">
        <button
          v-for="emoji in filteredEmojis"
          :key="emoji"
          type="button"
          class="emoji-picker-item"
          @click="select(emoji)"
        >{{ emoji }}</button>
      </div>
    </div>
  </div>
</template>

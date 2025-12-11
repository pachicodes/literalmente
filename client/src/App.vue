<script setup>
import { ref } from 'vue'
import axios from 'axios'

const sentence = ref('')
const result = ref(null)
const loading = ref(false)
const error = ref(null)

const checkUsage = async () => {
  if (!sentence.value) return
  
  loading.value = true
  result.value = null
  error.value = null

  try {
    const response = await axios.post('http://localhost:3000/api/check-usage', {
      sentence: sentence.value
    })
    result.value = response.data
  } catch (err) {
    console.error(err)
    error.value = 'Ocorreu um erro ao verificar a frase. Tente novamente.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div>
    <h1>Literalmente?</h1>
    <div class="card">
      <p>Digite uma frase para verificar se o uso da palavra "literalmente" está correto.</p>
      
      <div style="display: flex; justify-content: center; align-items: center; gap: 10px; flex-wrap: wrap;">
        <input 
          v-model="sentence" 
          type="text" 
          placeholder="Ex: Eu literalmente digitei isso." 
          @keyup.enter="checkUsage"
        />
        <button type="button" @click="checkUsage" :disabled="loading">
          {{ loading ? 'Verificando...' : 'Verificar' }}
        </button>
      </div>

      <div v-if="error" class="result" style="border: 1px solid red;">
        {{ error }}
      </div>

      <div v-if="result" class="result">
        <h2>
          Veredito: 
          <span :class="result.correct ? 'correct' : 'incorrect'">
            {{ result.correct ? 'CORRETO' : 'INCORRETO' }}
          </span>
        </h2>
        <p>{{ result.explanation }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
</style>

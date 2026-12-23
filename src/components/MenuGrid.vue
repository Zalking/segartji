<template>
  <v-row>
    <v-col v-for="menu in items" :key="menu.id" cols="12" sm="6" md="4" lg="3">
      <v-card class="rounded-xl elevation-2 h-100 d-flex flex-column">
        <v-img 
          :src="menu.image_path ? `http://127.0.0.1:8000/images/${menu.image_path}` : 'https://via.placeholder.com/200'" 
          height="200px" cover class="bg-grey-lighten-2"
        ></v-img>

        <v-card-item>
          <v-card-title class="font-weight-bold text-subtitle-1">{{ menu.name }}</v-card-title>
          <v-card-subtitle class="text-orange-darken-3 font-weight-bold text-h6 mt-1">
            Rp {{ Number(menu.price).toLocaleString('id-ID') }}
          </v-card-subtitle>
        </v-card-item>

        <v-card-text class="text-body-2 text-grey-darken-1 pt-0 flex-grow-1">
          {{ menu.description }}
        </v-card-text>

        <v-card-actions class="px-4 pb-4 mt-auto">
          <v-btn color="teal-darken-1" variant="elevated" block class="rounded-lg text-capitalize font-weight-bold" @click="$emit('add', menu)">
            <v-icon start>mdi-plus</v-icon> Tambah
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-col>
  </v-row>
</template>

<script>
export default {
  props: ['items'],
  emits: ['add']
}
</script>
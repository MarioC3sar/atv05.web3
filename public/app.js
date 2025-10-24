// API Base URL
const API_URL = 'http://localhost:3000/api';

// Estado da aplicação
let items = [];
let editingItemId = null;

// Elementos do DOM
const form = document.getElementById('music-form');
const itemsContainer = document.getElementById('items-container');
const itemCount = document.getElementById('item-count');
const formTitle = document.getElementById('form-title');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');

// Filtros
const filterSearch = document.getElementById('filter-search');
const filterTipo = document.getElementById('filter-tipo');
const filterEstado = document.getElementById('filter-estado');

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    loadItems();
    setupEventListeners();
});

// Configurar event listeners
function setupEventListeners() {
    form.addEventListener('submit', handleSubmit);
    cancelBtn.addEventListener('click', resetForm);
    
    filterSearch.addEventListener('input', filterItems);
    filterTipo.addEventListener('change', filterItems);
    filterEstado.addEventListener('change', filterItems);
}

// Carregar todos os itens
async function loadItems() {
    try {
        const response = await fetch(`${API_URL}/items`);
        if (!response.ok) throw new Error('Erro ao carregar itens');
        
        items = await response.json();
        renderItems(items);
        updateItemCount(items.length);
    } catch (error) {
        console.error('Erro:', error);
        showNotification('Erro ao carregar itens', 'error');
    }
}

// Renderizar itens na tela
function renderItems(itemsToRender) {
    if (itemsToRender.length === 0) {
        itemsContainer.innerHTML = '<p class="empty-state">Nenhum item encontrado.</p>';
        return;
    }

    itemsContainer.innerHTML = itemsToRender.map(item => `
        <div class="item-card" data-id="${item._id}">
            <div class="item-header">
                <span class="item-type ${item.tipo}">${item.tipo === 'vinil' ? '💿 Vinil' : '💽 CD'}</span>
            </div>
            
            <h3 class="item-title">${escapeHtml(item.titulo)}</h3>
            <p class="item-artist">🎤 ${escapeHtml(item.artista)}</p>
            
            <div class="item-details">
                <div class="item-detail">
                    <span class="item-detail-label">Ano</span>
                    <span class="item-detail-value">${item.ano}</span>
                </div>
                <div class="item-detail">
                    <span class="item-detail-label">Gênero</span>
                    <span class="item-detail-value">${escapeHtml(item.genero)}</span>
                </div>
                <div class="item-detail">
                    <span class="item-detail-label">Estado</span>
                    <span class="item-estado ${item.estado}">${capitalizeFirst(item.estado)}</span>
                </div>
                ${item.gravadora ? `
                <div class="item-detail">
                    <span class="item-detail-label">Gravadora</span>
                    <span class="item-detail-value">${escapeHtml(item.gravadora)}</span>
                </div>
                ` : ''}
            </div>
            
            ${item.preco ? `<div class="item-price">R$ ${Number(item.preco).toFixed(2)}</div>` : ''}
            
            ${item.dataAquisicao ? `
                <div class="item-detail">
                    <span class="item-detail-label">Adquirido em</span>
                    <span class="item-detail-value">${formatDate(item.dataAquisicao)}</span>
                </div>
            ` : ''}
            
            ${item.observacoes ? `<div class="item-observacoes">📝 ${escapeHtml(item.observacoes)}</div>` : ''}
            
            <div class="item-actions">
                <button class="btn btn-success" onclick="editItem('${item._id}')">✏️ Editar</button>
                <button class="btn btn-danger" onclick="deleteItem('${item._id}')">🗑️ Excluir</button>
            </div>
        </div>
    `).join('');
}

// Manipular envio do formulário
async function handleSubmit(e) {
    e.preventDefault();
    
    const formData = getFormData();
    
    try {
        let response;
        if (editingItemId) {
            // Atualizar item existente
            response = await fetch(`${API_URL}/items/${editingItemId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
        } else {
            // Criar novo item
            response = await fetch(`${API_URL}/items`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
        }
        
        if (!response.ok) throw new Error('Erro ao salvar item');
        
        showNotification(editingItemId ? 'Item atualizado com sucesso!' : 'Item adicionado com sucesso!', 'success');
        resetForm();
        loadItems();
    } catch (error) {
        console.error('Erro:', error);
        showNotification('Erro ao salvar item', 'error');
    }
}

// Obter dados do formulário
function getFormData() {
    const data = {
        titulo: document.getElementById('titulo').value,
        artista: document.getElementById('artista').value,
        tipo: document.getElementById('tipo').value,
        ano: parseInt(document.getElementById('ano').value),
        genero: document.getElementById('genero').value,
        estado: document.getElementById('estado').value,
    };
    
    const gravadora = document.getElementById('gravadora').value;
    if (gravadora) data.gravadora = gravadora;
    
    const preco = document.getElementById('preco').value;
    if (preco) data.preco = parseFloat(preco);
    
    const dataAquisicao = document.getElementById('dataAquisicao').value;
    if (dataAquisicao) data.dataAquisicao = new Date(dataAquisicao);
    
    const observacoes = document.getElementById('observacoes').value;
    if (observacoes) data.observacoes = observacoes;
    
    return data;
}

// Editar item
async function editItem(id) {
    try {
        const response = await fetch(`${API_URL}/items/${id}`);
        if (!response.ok) throw new Error('Erro ao carregar item');
        
        const item = await response.json();
        
        // Preencher formulário
        document.getElementById('item-id').value = item._id;
        document.getElementById('titulo').value = item.titulo;
        document.getElementById('artista').value = item.artista;
        document.getElementById('tipo').value = item.tipo;
        document.getElementById('ano').value = item.ano;
        document.getElementById('genero').value = item.genero;
        document.getElementById('estado').value = item.estado;
        document.getElementById('gravadora').value = item.gravadora || '';
        document.getElementById('preco').value = item.preco || '';
        document.getElementById('observacoes').value = item.observacoes || '';
        
        if (item.dataAquisicao) {
            const date = new Date(item.dataAquisicao);
            document.getElementById('dataAquisicao').value = date.toISOString().split('T')[0];
        }
        
        editingItemId = id;
        formTitle.textContent = 'Editar Item';
        submitBtn.textContent = '💾 Salvar Alterações';
        cancelBtn.style.display = 'inline-flex';
        
        // Scroll para o formulário
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
        console.error('Erro:', error);
        showNotification('Erro ao carregar item para edição', 'error');
    }
}

// Deletar item
async function deleteItem(id) {
    if (!confirm('Tem certeza que deseja excluir este item?')) return;
    
    try {
        const response = await fetch(`${API_URL}/items/${id}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) throw new Error('Erro ao deletar item');
        
        showNotification('Item excluído com sucesso!', 'success');
        loadItems();
    } catch (error) {
        console.error('Erro:', error);
        showNotification('Erro ao excluir item', 'error');
    }
}

// Resetar formulário
function resetForm() {
    form.reset();
    document.getElementById('item-id').value = '';
    editingItemId = null;
    formTitle.textContent = 'Adicionar Novo Item';
    submitBtn.textContent = '➕ Adicionar Item';
    cancelBtn.style.display = 'none';
}

// Filtrar itens
function filterItems() {
    const searchTerm = filterSearch.value.toLowerCase();
    const tipoFilter = filterTipo.value;
    const estadoFilter = filterEstado.value;
    
    const filtered = items.filter(item => {
        const matchSearch = item.titulo.toLowerCase().includes(searchTerm) || 
                          item.artista.toLowerCase().includes(searchTerm);
        const matchTipo = !tipoFilter || item.tipo === tipoFilter;
        const matchEstado = !estadoFilter || item.estado === estadoFilter;
        
        return matchSearch && matchTipo && matchEstado;
    });
    
    renderItems(filtered);
    updateItemCount(filtered.length);
}

// Atualizar contador de itens
function updateItemCount(count) {
    itemCount.textContent = `${count} ${count === 1 ? 'item' : 'itens'}`;
}

// Mostrar notificação
function showNotification(message, type = 'info') {
    // Implementação simples com alert
    // Em produção, você pode usar uma biblioteca de toast/notification
    alert(message);
}

// Utilidades
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR');
}
